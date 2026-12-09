---
'@craftjs/utils': patch
---

Fix `Watcher.notify` skipping a subscriber when another subscriber unsubscribes during the same notify.
