---
title: "Beyond the Chatbot: What Changes When AI Gets Connected?"
author: Shajani Kathiravan
date: 2026-12-12
category: AI & Data
excerpt: "AI can answer questions, but what changes when it can use external tools? Explore AI with and without MCP through a practical GitHub example."
authorLink: https://www.linkedin.com/in/shajani-kathiravan/
readTime: 7 min
cover: beyond-the-chatbot-understanding-mcp.webp
coverAlt: A white chat bubble with a pink AI star wired to code, database, and folder cards on a pink grid
---

# Beyond the Chatbot: What Changes When AI Gets Connected?

Imagine asking an AI assistant to explain a bug in your GitHub project. It can explain the error, suggest possible causes and even help you write a fix. But then you ask: "Can you check the open issues in my repository and tell me whether someone has already reported this?"

That question introduces a different challenge. The AI may be good at understanding your request, but it cannot automatically see the contents of your GitHub account. It needs a way to access the relevant information.

This is where the idea of connecting AI to external tools becomes important. One approach to making those connections more consistent is the **Model Context Protocol (MCP)**.

## First, what can AI do without MCP?

Think about a regular chat with an AI assistant. You type a question, and the model generates a response based on the information available in the conversation and what it has learned during training.

For example, you could paste a Python error message and ask the assistant to explain it. It can reason about the message and suggest what to check next.

But suppose the information you need is in another application: a GitHub issue, a file in a workspace, a database record or a message in a team chat. Unless the AI application has been given a way to access that service, it cannot independently retrieve that information just because you mentioned it.

You could open the application yourself, find the relevant information and paste it into the conversation. The AI can then work with what you supplied.

So the limitation is not that AI cannot understand the question. It is that the required information or action may be outside the conversation.

## What changes when AI is connected to tools?

Now imagine the same AI assistant is connected to GitHub through an integration.

You ask: "Find the open issues related to authentication in my repository and summarise them."

If the application has the appropriate GitHub access, it can use an available capability to retrieve issue information. The results can be passed back to the AI, which can organise them into a readable summary.

The experience feels different: instead of manually moving information between applications, you can ask for it in natural language.

There is an important detail, though: **MCP is not the only way to connect AI to external tools.** Developers can build direct API integrations and other custom connections too. MCP offers a shared protocol so compatible AI applications and services have a more consistent way to communicate.

## So, what is MCP?

**Model Context Protocol (MCP)** is an open protocol that standardises how AI applications can connect to external data sources and tools.

A useful comparison is USB-C. A common connector makes it easier for different devices and accessories to work together. In a similar way, MCP defines a common way for AI applications to communicate with services that expose MCP capabilities.

The comparison is about standardisation, not the technology itself: MCP is a software protocol, not a physical connector.

Why does this matter? Without a shared approach, developers may need to create and maintain separate integrations for different AI applications and services. Each integration can have its own way of describing available functions, sending requests and returning results.

MCP gives compatible applications and servers a common structure. This can make integrations easier to reuse and combine.

## How does MCP work?

MCP uses a client-server architecture with three main parts:

- **Host:** The AI application the user interacts with. It coordinates the AI experience and manages connections to MCP servers.
- **Client:** A component inside the host that communicates with a particular MCP server. A host can create multiple clients to connect to different servers.
- **Server:** A program or service that exposes selected capabilities, such as information or actions, to the client.

For example, an AI coding assistant could act as the host. It could use an MCP client to communicate with a GitHub MCP server. That server could then use its configured GitHub access to retrieve repository information or carry out supported operations.

In simple terms: the host is the application, the client handles MCP communication, and the server makes specific capabilities available.

## Tools, resources and prompts: what can a server expose?

MCP servers can provide different kinds of capabilities. Three important building blocks are tools, resources and prompts.

- **Tools** let an AI application request an action. A GitHub-related example could be searching issues or creating an issue, if the server supports that operation and has the required permission.
- **Resources** provide information that can be used as context. Examples might include repository details, file contents or database records.
- **Prompts** are reusable templates that help structure an interaction, such as a template for reviewing a code change.

A quick way to remember them: tools do something, resources provide information, and prompts offer reusable instructions. Not every MCP server needs to provide all three.

## A practical example: asking AI about GitHub issues

Let's walk through the authentication-issue example.

1. **You ask a question.** In an AI application that supports MCP, you ask it to summarise open authentication-related issues in a repository.
2. **The application identifies what it needs.** The AI application determines that it needs issue information from GitHub and selects an appropriate available capability.
3. **The client sends a request.** The MCP client communicates with the GitHub MCP server using the protocol.
4. **The server accesses GitHub.** Based on its configuration and granted permissions, the server retrieves the relevant information.
5. **The result returns to the AI application.** The client passes the server's response back to the host, where the AI can use it to prepare a summary.

The summary is generated from the information returned by the connected service. The exact operations available depend on the server implementation, configuration and permissions.

GitHub maintains an official MCP server that developers can explore to understand how GitHub capabilities can be exposed to MCP-compatible applications: [GitHub MCP Server](https://github.com/github/github-mcp-server).

## Is MCP the same as an API?

If you have worked with REST APIs, this is a natural question.

An **API** defines how one software system can interact with another. For example, a developer can use GitHub's REST API to retrieve repository information or create an issue.

**MCP** defines a standard way for an AI application to discover and communicate with capabilities exposed by an MCP server.

They are related, but they are not interchangeable. An MCP server may use an existing API behind the scenes and expose selected operations through MCP. MCP does not replace the underlying service API; it provides a consistent integration layer for compatible AI applications.

## What should we consider before connecting AI to tools?

Connecting an AI application to external services can be useful, but it also means thinking carefully about access and permissions.

Reading a public repository is different from changing code in a private one. Creating an issue is different from merging a pull request. The access available to an AI application depends on authentication, server configuration and the permissions granted by the user or organisation.

A few sensible practices make a difference:

- Grant only the permissions needed for the task.
- Keep access tokens and other credentials out of prompts and source code.
- Prefer read-only access when write operations are not required.
- Review consequential actions before allowing them to proceed.
- Treat information retrieved from issues, comments and files as untrusted input rather than automatically following instructions found inside it.

The goal should not be to connect every application without thought. It should be to provide useful access with clear boundaries.

## Beyond answering questions

The shift from a standalone chatbot to an AI application connected to tools is not simply about making answers longer or more impressive. It changes what the application can help with.

An assistant may be able to retrieve information from a repository, refer to documents, or request an action from a connected service. MCP is one standard that helps developers build these connections in a consistent and reusable way.

It does not make every AI model automatically capable of using every application. The host must support MCP, a suitable server must be available, and the necessary permissions must be configured.

For developers, this opens up an interesting area to explore: building servers that expose useful capabilities from their own applications, or connecting existing services to AI workflows.

The question is no longer only, "What can an AI assistant answer?" It is also, "What information can it access, what actions can it request, and how do we make those connections responsibly?"

That is what makes the move beyond the chatbot worth understanding.

## Further reading

- [Model Context Protocol: Introduction](https://modelcontextprotocol.io/introduction)
- [MCP: Architecture](https://modelcontextprotocol.io/docs/concepts/architecture)
- [GitHub's official MCP Server](https://github.com/github/github-mcp-server)
