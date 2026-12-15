---
title: Factorio HTTP API usage guidelines
url: https://wiki.factorio.com/Factorio_HTTP_API_usage_guidelines
categories: Technical
---

## General

Third party clients are welcome to use our HTTP APIs if they provide a benefit to players and creators in the Factorio community.
We ask developers to:

- ensure user privacy, e.g. by properly securing account secrets like passwords, tokens or API keys.

- respect server resources, e.g. by using exponential backoff in case of errors.

- communicate that their tool/library is in no way sanctioned by or associated with Wube Software.

We reserve the right to ban or rate limit abusive clients, IP addresses or accounts. Unless stated otherwise, our APIs should be considered internal.

## Categories

### Internal

- These APIs are only supported for use with the official Factorio game clients or websites.

- Up-to-date documentation is not guaranteed.

- We strive to support very old Factorio releases, so these APIs won't change much most of the time.

### Public

- These APIs are intended to support developers building integrations with the official Factorio game clients or websites.

- Documentation will be kept up-to-date.

- Breaking changes to these APIs are communicated in a reasonable timeframe.

### Experimental

- Short-lived, unstable APIs

- For testing new features with the community

## APIs

### Internal

- Download API

- Matchmaking API

- Mod portal API

- Web authentication API

- Multiplayer authentication API

### Public

- Mod upload API

- Mod details API

- Mod images API

- Mod publish API

### Experimental
