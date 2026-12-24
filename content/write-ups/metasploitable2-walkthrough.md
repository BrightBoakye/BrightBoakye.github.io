---
title: "Metasploitable2: from first scan to root"
date: 2026-12-23T09:00:00Z
categories: [write-ups]
tags: [metasploitable, web, linux]
summary: "Five ways into a deliberately vulnerable lab machine, what did not work at first, and how to fix each problem."
draft: false
---

## Overview

Metasploitable2 is a Linux machine built to be insecure, so people can practise safely. I tested it in April 2026 and got in five different ways. Three of them gave me full control as root.

| Way in | Weakness | Access gained |
| :--- | :--- | :--- |
| Telnet | Default password | root |
| FTP | Backdoored software | root |
| VNC | Weak password | root desktop |
| Web form | Command injection | `www-data` |
| Web form | SQL injection | User records |

## Setup / Scope

- **Target:** Metasploitable2 at `192.168.56.101`
- **Attacker machine:** Kali Linux at `192.168.56.102`
- **Network:** a private virtual lab in VirtualBox

Only test machines you own or have written permission to test.

## Walkthrough

### 1. Scan the target

I started with Nmap to see which services were running and which versions they used.

```bash
nmap -A -sV 192.168.56.101
```

![Nmap results showing port 21 open with vsftpd 2.3.4 and anonymous FTP login allowed](/images/metasploitable2/nmap.webp)

Of the 1,000 ports Nmap checks by default, 23 were open. These stood out:

| Port | Service | Why it matters |
| :--- | :--- | :--- |
| 21 | vsftpd 2.3.4 | A version with a known backdoor |
| 23 | Telnet | Sends passwords without encryption |
| 80 | Apache 2.2.8 | Hosts vulnerable web apps |
| 445 | Samba 3.0.20 | Very old file sharing software |
| 1524 | Bind shell | Nmap labels it a root shell |
| 3306, 5432 | MySQL, PostgreSQL | Databases open to the network |
| 5900 | VNC | Remote desktop |

One command had already given me several ways to try.

### 2. Default Telnet login

My first login attempt failed because I used the wrong username. Then I read the banner: the machine prints its own username and password on the login screen.

![Telnet session where the first login fails and the msfadmin login works](/images/metasploitable2/telnet.webp)

With `msfadmin` as both username and password, I was in. That account can use `sudo`, so root took one more command.

```bash
telnet 192.168.56.101
whoami   # msfadmin
sudo su
whoami   # root
```

**Fix:** turn off Telnet, use SSH with keys, and change every default password.

### 3. Backdoored FTP service

Someone once added a backdoor to the vsftpd 2.3.4 download (CVE-2011-2523). If a username ends in `:)`, the server opens a root shell on port 6200.

This one confused me at first. I logged in as `anything:)`, typed `whoami` and got nothing back. The FTP session just hung until it timed out.

![FTP session that hangs after logging in with a username ending in a smiley face](/images/metasploitable2/ftp.webp)

The exploit had worked, but I was looking in the wrong place. The shell opens on a different port, so it needs a second connection.

```bash
nmap -p 6200 192.168.56.101   # 6200/tcp open
nc 192.168.56.101 6200
whoami                        # root
```

**Fix:** remove this version and install a supported one from a trusted source. Check the signature or checksum of what you download.

### 4. SQL injection

The web server hosts Damn Vulnerable Web Application (DVWA), a site made for practice. I set its security level to low. One page asks for a user ID and shows that user's name. I entered this instead:

```text
1' OR '1'='1
```

![DVWA page showing the names of five users after the SQL injection](/images/metasploitable2/sql-injection.webp)

The page puts my text straight into its database query. Because `'1'='1'` is always true, it returned all five users instead of one.

**Fix:** use parameterised queries, so the database never treats input as code.

### 5. Command injection

Another DVWA page pings an address for you. I added a second command after a semicolon:

```text
127.0.0.1; whoami
```

![DVWA ping page showing normal ping results followed by www-data](/images/metasploitable2/command-injection.webp)

The last line of the reply is `www-data`, the account the web server runs as. That means the server ran my command. This account is not root, but it gives an attacker a place to start.

**Fix:** do not pass user input to a system shell. If the feature is needed, accept only valid IP addresses.

### 6. Weak VNC password

VNC lets you control a computer's screen remotely. I used a Metasploit module that tries common passwords.

```text
use auxiliary/scanner/vnc/vnc_login
set RHOSTS 192.168.56.101
run
```

![Metasploit reporting a successful VNC login, followed by a connection to the root desktop](/images/metasploitable2/vnc.webp)

The password was `password`. Connecting with `vncviewer` opened root's desktop.

**Fix:** use a strong password, and allow VNC only through a VPN or SSH tunnel.

## Lessons learned

1. **Read everything on the screen.** The Telnet banner gave me the password, and I missed it the first time.
2. **No reply does not mean an exploit failed.** Learn what it is supposed to do, then check there.
3. **Simple mistakes do the most damage.** Two of the three ways to root needed only a bad password.
4. **Know what you are running.** A list of software versions would have flagged the FTP server.
5. **One fix is not enough.** Closing any single hole here still leaves the others open.

## References

- [My original notes and full screenshots](https://github.com/BrightBoakye/metasploitable2-pentest)
- [CVE-2011-2523 at NVD](https://nvd.nist.gov/vuln/detail/CVE-2011-2523)
- [OWASP: SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [OWASP: OS Command Injection Defense Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html)
