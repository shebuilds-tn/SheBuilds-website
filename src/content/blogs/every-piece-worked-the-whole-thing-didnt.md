---
title: Every Piece Worked. The Whole Thing Didn't.
author: Navathara R
date: 2026-12-12
category: Engineering
excerpt: AI can write every part of your project in minutes. The hard part is making the parts agree. What hackathon builds taught me about the step AI can't do for you.
authorLink: https://github.com/navathara
cover: every-piece-worked-the-whole-thing-didnt.webp
coverAlt: Three interlocking browser, server, and AI puzzle blocks with sparks between them on a blush pink grid
---
There is a particular kind of silence at a hackathon. The frontend loads. The backend responds. The AI model answers when you test it by itself. Every piece, on its own, works. Then you connect them, press the button, and nothing happens.

I have been in that silence more than once. During one of my hackathon builds, it happened when the frontend and backend had to talk to each other. Both sides worked independently, but getting them to communicate and return the expected responses was another challenge. This post is about why it keeps happening, and what I do differently now.

## The part AI is great at

I build most of my projects with AI help, and I'll say it plainly: it is fast. Ask for a React component and you get one. Ask for an API endpoint and you get that too. Each answer looks right, and usually it is right, for the question you asked.

The catch is those last words. You asked about one piece, so the AI answers about one piece. It has no view of your other pieces, your account limits, or what changed in a service last month.

Think of a cook who makes every dish perfectly, each in a separate kitchen. Nobody checks that the dishes finish at the same time, that the plates fit the table, or that the sauce suits the guest. Every dish is correct. The dinner is not.

## Where it actually broke

When I look back at my builds, the failures were rarely in the code the AI wrote. They were in the places where one part had to agree with another. Two kinds showed up again and again.

**The calls that didn't scale.** While building an AI-powered application, I ran into trouble making multiple Gemini API calls. Making a separate call for every piece of information I needed ran into the API's rate limits, so I had to rethink how the requests were handled, and I ended up making several of them in parallel. Parallel calls help with waiting time, but they don't make a rate limit go away. The limit counts requests, not how long they take. Rate limits are easy to overlook when you test one request at a time. They show up when a single workflow needs several calls. No generated code accounted for the limits on my account, because those limits live in the account, not in the code. The lesson: getting an API call to work once doesn't mean the whole system can handle the number of calls it needs.

**The frontend and backend that wouldn't talk.** During another hackathon build, the backend worked when I tested it on its own, and the frontend worked on its own too. But when the frontend tried to use the backend, nothing came through. The cause was CORS. Browsers have a safety rule: a web page is only allowed to read answers from a server on a different address if that server explicitly says it's okay. My backend hadn't said so, so the browser quietly refused to hand over the response. Nothing was wrong with the code on either side. The rule lives in the browser and in the server's settings, in the space between the two, and nobody owns that space unless you do.

## What I do differently now

- **Connect early, not last.** On day one I join the smallest version of every piece, even if each piece does almost nothing, and I test through the real frontend. Some problems, like CORS, only appear when a browser is involved. Testing the backend alone will never show them.
- **Count your calls.** Work out how many API calls one user action really triggers, and check that number against your limits before the demo.
- **Check outside services against their current docs.** Model names, limits, and access rules come from the source, never from what the AI remembers.
- **Test with realistic use once, before the demo.** Not during it.
- **Ask the AI about the seams.** Instead of "write this endpoint," I ask what the endpoint assumes about the frontend, and what could go wrong when they connect.

## What this means

AI changed who writes the pieces. It did not change who is responsible for the whole. The job that remains is the integrator's: knowing what each part assumes, and checking that the assumptions match. That skill grows every time something breaks in front of you.

If you build with AI, try this on your next project. Before you write any feature, make the ugliest possible version of the whole thing work from start to finish. Then improve the pieces. You'll hit the silence early, while there is still time to fix it.
