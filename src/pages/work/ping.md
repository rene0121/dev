---
layout: ../../layouts/CaseStudy.astro
title: Ping, rebuilt from raw sockets
description: A C++ reimplementation of ping using raw ICMP sockets on Windows, with hand-built packets, checksums, reply filtering and round-trip timing.
eyebrow: Case study · Networking (DigiPen CS 260)
role: Sole developer
team: Individual project
when: Fall 2026
stack: [C++, Winsock 2, ICMP, Raw sockets]
note: Course project. DigiPen owns the code, so the source isn't public. I'm glad to walk through it in an interview.
---

<p class="lead">A command-line ping that talks ICMP directly: it builds each echo request byte by byte, sends it once per second, and reports reply size, round-trip time and TTL, matching the output of the Windows <code>ping</code> tool.</p>

<!-- TODO: terminal run on Windows (needs admin), e.g. /dev/work/ping-run.png -->

## Problem and constraints

Ping is the first tool anyone reaches for when a network is acting up. The assignment was to rebuild it without the operating system's ping helpers, using only a raw socket. That means no TCP or UDP, no ports and no library doing the packet work.

- The program must accept an IPv4 address or a host name.
- It sends one echo request per second until the user presses Ctrl+C.
- It has to tell apart real replies, timeouts, "destination unreachable" and "time exceeded" messages.

## Approach

<ul class="flow" aria-label="Data flow">
  <li>Resolve host</li><li class="arrow" aria-hidden="true">→</li>
  <li class="key">Build ICMP echo + checksum</li><li class="arrow" aria-hidden="true">→</li>
  <li>sendto() on raw socket</li><li class="arrow" aria-hidden="true">→</li>
  <li>Poll recvfrom() for 1 s</li><li class="arrow" aria-hidden="true">→</li>
  <li>Parse IP + ICMP headers</li><li class="arrow" aria-hidden="true">→</li>
  <li>Report</li>
</ul>

- **Packets built by hand.** Each request is a packed struct: type, code, checksum, identifier, sequence number and a 32-byte payload. The Internet checksum (a ones'-complement sum folded to 16 bits) is computed over the whole packet before sending.
- **Host lookup.** The argument is tried as a literal IPv4 address first, then resolved through DNS with `getaddrinfo`, restricted to IPv4 to match the socket.
- **Non-blocking receive.** The socket is switched to non-blocking mode, so the receive loop can poll, enforce a one-second timeout, and still respond instantly to Ctrl+C through an atomic flag set by a console handler.
- **Reading the reply.** A raw socket hands back the full IPv4 packet, so the code reads the header length from the first byte to find where ICMP starts, and pulls the TTL from the IP header.
- **Filtering out noise.** A raw ICMP socket sees every ICMP packet on the machine, including its own outgoing request on loopback and replies meant for other ping programs. Replies are matched on the identifier, which is set from the process ID.

<figure class="shot">
  <img src="/dev/work/ping-code.png" width="800" height="518" loading="lazy" alt="C++ excerpt from wait_for_reply: skip packets too short for an ICMP header, skip the program's own echo request and replies addressed to other ping programs, then read the TTL from byte 8 of the IPv4 header." />
  <figcaption>From my receive loop: finding the ICMP header inside the raw IPv4 packet and ignoring traffic that isn't ours.</figcaption>
</figure>

## Trade-off

Polling with a short sleep is simpler than waiting with `select()`, and it makes the Ctrl+C check trivial. The cost is up to 10 ms of extra latency in the reported time and a little wasted CPU. For a once-per-second diagnostic tool, simplicity won.

## Result

The program reproduces Windows ping's behaviour for reachable hosts, unknown host names, timeouts and ICMP error replies. It also explains a common failure: raw sockets need administrator rights, so it prints a clear message instead of a bare error code.

## What I'd do next

- Add a summary on exit: packets sent and received, loss percentage, and min / average / max round-trip time.
- Use a high-resolution clock instead of millisecond ticks so local pings don't all read 0 ms.
- Support IPv6 with ICMPv6.
