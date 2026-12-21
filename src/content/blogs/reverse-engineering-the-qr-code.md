---
title: Reverse-Engineering the QR Code on Every Chai Stall in Tamil Nadu
author: pfgctrl07
date: 2026-12-11
category: Engineering
excerpt: UPI QR codes survive torn stickers, rain, and chai spills on every roadside stall. The reason is a 1960s error-correction trick hiding in plain sight.
cover: reverse-engineering-the-qr-code.webp
coverAlt: A dog-eared white QR code card with a chai splash beside a steaming glass of chai on a rose pink grid
---
Walk into any tea shop in Tamil Nadu and you will see one: a small laminated square taped next to the cash box, corners peeling, one edge often covered by a stapled receipt or a smear of something you'd rather not identify. You scan it anyway, and it works. That should not be possible. A barcode with a scratch on it fails. A QR code with a third of it missing still pays the chai-kadai owner in two seconds. This post is about why.

## The grid is not just data

Open any QR code in an image viewer and zoom in. Three of the four corners carry a bold square-within-a-square pattern, and the fourth has a smaller version of the same shape. These are the finder and alignment patterns, and they exist for one reason: so your phone's camera can figure out where the code is, how big it is, and whether you're looking at it straight-on or from an angle while balancing a cup of tea in your other hand. Running along two edges near the corners is a dashed line called the timing pattern, alternating black and white cells, which tells the scanner exactly how to count the grid squares even if the photo is slightly warped by lens distortion.

None of this is the message. The actual UPI payment string, something like a merchant ID wrapped in a upi://pay link, lives in the remaining cells, packed in as binary data, grouped into 8-bit codewords. If you only needed to store that string, you'd be done. The interesting part of a QR code is everything that got added on top of it.

## Rebuilding the error-correction layer

In 1960, a mathematician named Irving Reed and his colleague Gustave Solomon published a method for encoding data so that it could be reconstructed even after part of it was destroyed. Reed-Solomon codes went on to get satellites talking to Earth through solar interference, let CDs play through scratches, and, decades later, became the backbone of the QR code's resilience.

Here is the idea, without the Galois field algebra: instead of storing your message as a plain sequence of bytes, you treat the message as a set of points that define a mathematical curve, then generate extra "checking" codewords that are mathematically derived from the same curve. Lose some of the original codewords, and you can still work backward from the surviving ones and the checking codewords to reconstruct the exact curve, and therefore the exact original message. It's conceptually close to how you could still guess a damaged sentence if you had enough surrounding words and grammar rules; the redundancy is spread so evenly through the structure that no single chunk of damage can erase information, only make it costlier to recover.

A QR code gives you a choice of how much of this redundancy to bake in, called the error correction level:

- Level L recovers from about 7% damage
- Level M recovers from about 15% damage
- Level Q recovers from about 25% damage
- Level H recovers from about 30% damage

Most payment QR codes you generate through a UPI app default to level M or H, because the people designing them already know the code is going to end up printed on cheap paper, taped to a glass counter, and rained on. That stapled receipt covering one corner of the chai stall's QR code is very likely sitting entirely inside the margin the code was built to lose.

## Why the pattern looks "random"

Stare at a few different QR codes and the data region looks like static, no two alike even for similar messages. That is deliberate. If a QR code's raw encoded data happened to produce a large solid black or solid white region, a camera module trying to detect edges and timing cues could lose its lock on the grid, the same way a security camera struggles with a plain white wall. So after the message and error-correction codewords are laid into the grid, the QR code applies one of eight fixed XOR mask patterns on top of the whole data area, chosen by testing all eight and picking whichever produces the fewest problematic runs of same-color cells, the least symmetry, and the most even balance of black to white. The chosen mask number gets stored in a small format-information area near the top-left finder pattern, so your phone's decoder knows to XOR it right back off before reading the real bits underneath. What looks like noise is a code actively defending itself against the specific weaknesses of camera-based scanning.

## What this teaches, beyond QR codes

Reverse-engineering something you see every day usually ends the same way: the "boring" object turns out to be a small masterclass in a general engineering idea. Here the idea is that resilience is not the same as redundancy for its own sake, it is redundancy placed deliberately where failure is expected. The QR code's designers didn't just add extra data, they modeled the actual failure mode, a printed sticker degrading under sun, grease, and bad printers, and engineered a specific, tunable amount of recoverability against exactly that.

That is a pattern worth stealing for your own systems. When you add retries, checksums, replicated database copies, or circuit breakers, the question is never "how much redundancy can I afford," it's "what specific failure is this redundancy protecting against, and have I actually sized it to that failure." A QR code with error-correction level H does not waste space defending against problems it will never see; it was built by someone who knew exactly how its physical copies would end up getting abused.

Next time you're waiting for your chai, hold your thumb over a third of that sticker and scan it anyway. It will probably still work. Now you know why.
