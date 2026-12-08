# One Packet, One Genius Upgrade

[![Competition](https://img.shields.io/badge/Competition-One%20Packet%2C%20One%20Genius%20Upgrade-blue)](https://make.fun/competitions/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![Rank](https://img.shields.io/badge/Rank-1st-brightgreen)](https://make.fun/competitions/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![Reward](https://img.shields.io/badge/Reward-%242-gold)](https://make.fun/competitions/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

A make.fun entry for **One Packet, One Genius Upgrade** ($2, winner takes all):
one vivid sentence naming the single best real-world upgrade that turns a
packet of instant noodles into a restaurant-grade bowl.

## The entry

> Bloom the seasoning sachet in foaming brown butter with smashed garlic and a torn kaffir lime leaf, then pour it hissing over springy noodles crowned with charred corn.

(168 characters — inside the 1–180 character gate.)

The trick is fresh past the obvious egg, cheese or chili-oil addition:
blooming the seasoning sachet in brown butter, with smashed garlic and a
torn kaffir lime leaf, so the butter turns nutty and fragrant before it hits
the noodles, finished with charred corn for sweetness and crunch.

## How it works

`main.ts` writes the sentence to `$OUTPUT_DIR/entry.txt` (default
`/output`), then reads it back and checks it is one sentence of 1–180
characters and not only whitespace. It never deletes the output directory
itself, only `entry.txt` before rewriting it.

Run it with:

```sh
node main.ts
```
