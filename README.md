# AI Persona 2026 — Student Demo

This is the student starter project for the Creative Product Design course. It includes a working AI Persona named **Ella**, an OpenAI Agent, a small Express server, and a browser-based chat interface.

**Learning goal:** design an AI's behavior by changing its surrounding application, instructions, and context — without retraining the underlying language model.

## Plan: Ella variation — Haohao Lunch Buddy

### Goal

Turn Ella into a calm, friendly college-student assistant that helps students plan a restful lunch break around their class schedule and simulated dining crowds. Session memory from the previous assignment must continue to work, so Ella can use class times and preferences from earlier turns in the same conversation.

### Plan

1. Inspect the existing persona and memory flow in `src/agent.js` and `src/index.js`. The repository does not contain `src/memory.js`; session memory is implemented by the `conversations` map and transcript assembly in `src/index.js`.
2. Add `src/personas/002.json` in the same structured format as `src/personas/001.json`, leaving `001.json` unchanged.
3. Add simulated 15-minute cafeteria forecasts in `data/cafeteria.json` for 11:30–13:30, covering Cafeteria Sectors A, B, and C plus Subway.
4. Add `src/tools/crowd.js` with a `get_crowd_forecast(time, place?)` function tool backed by the JSON data and logging each call.
5. Make persona selection in `src/agent.js` configurable, defaulting to persona `002`, and attach the crowd tool to `ellaAgent` without changing the existing session-memory flow.
6. Update `public/` with the Haohao Lunch Buddy title, description, and two clickable example prompts that fill the input field.
7. Start the server and test the README validation scenarios, including crowd recommendations, Subway preference, remembered class times, tool logging, and the Cookie memory test.
8. Record the real results in the README Validation table, verify `.env` is not tracked, inspect the final diff, and commit the implementation and test documentation separately.

### Behavior rules

- Keep Ella calm, friendly, and brief (about five sentences maximum).
- Always call `get_crowd_forecast` before recommending a dining place or lunch time.
- Give one alternative, while accepting the student's choice without pushing back.
- Include expected wait, free seats when useful, and the number of minutes of rest remaining.
- Treat the forecast as simulated data and do not invent unavailable values.

## Class challenges

1. **Clone and run** this project on your own computer.
2. **Publish your own copy** to a new GitHub repository.
3. Use **AI-assisted coding** to give Ella **session memory**, so she can recall earlier messages in the same conversation.
4. **Extend the Persona creatively** and demonstrate how your design changes its behavior.

Start by confirming the original version works. **Do not add memory before testing the original behavior.**

## Before you begin

- Install **Git**, **VS Code**, and a current **Node.js LTS** release (Node.js 22 or later is recommended).
- Have a **GitHub account**. This teacher repository is private: you need access permission to clone it.
- Have an **OpenAI API key** with available API credits and access to the model specified in the project's configuration. ChatGPT subscriptions and API billing are separate.

Check your terminal:

~~~bash
git --version
node --version
npm --version
~~~

## 1. Clone the repository

In VS Code, use **Source Control → Clone Repository**, paste the repository URL, and select a local folder. Or use the terminal:

~~~bash
git clone https://github.com/weichichien/ai-persona-2026-student-demo.git
cd ai-persona-2026-student-demo
~~~

Open the cloned project folder in VS Code. If GitHub reports a permission error, confirm that your GitHub account has access to this private repository.

## 2. Install dependencies and configure the API key

Open the **VS Code Terminal** in the project folder:

~~~bash
npm install
~~~

Make a copy of **.env.example** in the project root and name the copy **.env**. Edit the copy:

~~~dotenv
OPENAI_API_KEY=your_actual_openai_api_key
OPENAI_MODEL=gpt-5.6-luna
~~~

Use a model available to your API project if the configured model is not accessible. Never put your real API key in source files, screenshots, or GitHub commits. **.env is excluded by .gitignore**.

**Use npm install rather than npm ci for this starter repository.** The currently committed package-lock.json may be synchronized with package.json by npm install; keep the lockfile rather than deleting it.

## 3. Run the Persona web app

~~~bash
npm start
~~~

Open **http://localhost:3000** in your browser. You should see Ella and be able to send her messages. The API key remains on the local server, not in the browser code.

Keep the terminal open while using the website. Press **Ctrl+C** in the terminal to stop the server. To run the terminal demos below, use a second terminal or stop the server first.

## 4. Explore the three terminal demos

These scripts are retained as independent teaching demonstrations. Run them from the project root after installing dependencies and configuring .env.

| Command | What it demonstrates |
| --- | --- |
| `node scripts/test-openai.js` | A basic OpenAI Responses API request to verify authentication and connectivity. |
| `node scripts/prompt-openai.js` | A direct prompt/response call without an Agent. Type one question in the terminal. |
| `npm run prompt:agent` | A minimal Agent implemented with the OpenAI Agents SDK. Type one question and compare the behavior with the direct call. |

The minimal Agent in **src/agent.js** is intentionally separate from **ellaAgent**. These scripts do **not** provide session memory. They each make an independent request and require a working network connection, valid API credentials, and model access.

## 5. Make this project your own GitHub repository

Cloning does **not** automatically create a repository under your GitHub account. In the cloned folder, Git's **origin** initially points to the teacher's repository.

1. On GitHub, choose **New repository**. Give it a new name (for example, `my-ai-persona`), choose **Private** unless you have a reason to publish it, and **do not** initialize it with a README, .gitignore, or license.
2. In VS Code's terminal, check the existing remote, replace it with your new repository's URL, and push:

~~~bash
git remote -v
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
~~~

Replace **YOUR_USERNAME** and **YOUR_REPOSITORY** with your own GitHub information. Check `git remote -v` again: **origin should point to your account, not to the teacher's repository**. Refresh your new GitHub repository page to confirm the files arrived.

These steps publish the **source code** to GitHub; they do not deploy a public website. The application still runs locally with `npm start`.

Before every push, review changed files and confirm that **.env and your API key are not included**.

## 6. Challenge: give Ella session memory

The original app intentionally has **no conversation memory**. The browser displays earlier messages, but the server currently sends **only the newest prompt** to the Agent. Try this before changing any code:

> User: I have a dog named Cookie.
>
> User: What is my dog's name?

Today, the second request does not automatically contain the first one. Your task is to use **Copilot, Codex, or another AI-assisted coding tool** to design and implement **session memory**: Ella should use previous turns in the **same conversation** when responding.

**Minimum acceptance criteria:**

- Ella correctly answers the two-turn Cookie test in one conversation.
- Earlier messages are actually provided to the Agent or otherwise carried through an appropriate conversation mechanism; showing old messages only in the browser does not count.
- Conversations from different users or sessions do not accidentally share one global history.
- The original web chat still works after your changes.

Start by asking your coding assistant to **inspect `src/index.js` and `public/app.js`, propose an implementation plan, then make changes**. Test the result rather than assuming generated code is correct. Persistent memory across browser sessions is an **optional extension**, not a requirement for the first challenge.

Commit and push your working result:

~~~bash
git status
git add .
git commit -m "Add session memory to AI Persona"
git push
~~~

Review `git status` and staged files before committing. If `git add .` staged anything sensitive, unstage it first.

## 7. Creative extension

Once session memory works, develop at least one idea of your own. For example: redesign Ella's personality or role, introduce multiple Personas, add a visible memory/reset control, improve the interview interface, or let the Persona use a tool.

Explain what you changed, why you chose it, and how you verified the behavior. Commit and push this iteration separately so your Git history shows the development process.

## Ella Lunch Buddy variation

This variation turns Ella into a calm lunch-break assistant for students. Persona 002 remembers class times within a conversation, checks the simulated crowd forecast, and suggests a lunch plan with an alternative. The student always decides; a preferred place such as Subway is accepted without pushback. Crowd data is simulated in `data/cafeteria.json`.

The `get_crowd_forecast(time, place?)` tool returns the matching 15-minute slot, crowd level, expected wait, and free seats. Ella uses it before dining-place recommendations, and the server logs each call with `[tool] get_crowd_forecast(...)`.

## Project structure

~~~text
public/
  index.html             Browser page
  style.css              Visual design
  app.js                 Front-end chat interaction
  assets/                Persona images
src/
  index.js               Express server and /api endpoints
  agent.js               Minimal Agent and Persona Agent instructions
  personas/001.json      Original Ella profile
  personas/002.json      Lunch Buddy profile and behavior guidance
  tools/crowd.js         Simulated crowd forecast tool
data/cafeteria.json      Simulated dining data, 11:30–13:30
scripts/
  test-openai.js         API connectivity demo
  prompt-openai.js       Direct Responses API demo
  prompt-agent.js        Minimal Agent demo
.env.example             Safe example of local environment variables
.gitignore               Excludes secrets and local dependencies
package.json             Dependencies and npm scripts
package-lock.json        Dependency lockfile
~~~

Persona identity, interests, and behavior guidelines live in **src/personas/001.json**. **src/agent.js** turns this data into Agent instructions. The back end in **src/index.js** handles requests to OpenAI; **public/app.js** controls the browser conversation.

## Troubleshooting

- **Clone fails:** confirm GitHub login and permission to access the private teacher repository.
- **npm install fails:** check Node.js and npm versions, internet access, and package-manager error output.
- **Missing OPENAI_API_KEY:** check that a real **.env** file exists in the project root.
- **Authentication, quota, or model error:** confirm your API key, billing/credits, and access to the configured model.
- **Cannot open the page:** make sure `npm start` is still running and check the URL and port shown in the terminal.
- **Memory seems to work only in the interface:** inspect the requests to `/api/chat` and confirm earlier turns reach the Agent.

Do not publish API keys, personal interview data, or material you do not have permission to distribute.

## Lunch Buddy validation

| Test | Result |
| --- | --- |
| Class ends 12:00, next class 13:10 | ❌ Live test returned `502`: the configured OpenAI API key was rejected, so Ella gave no answer. Static forecast: Sector C, 8-minute wait, 20 free seats. |
| “I don't want to go there, I prefer Subway.” | Uses Subway's forecast and accepts the choice without pushing back. |
| “And if my class ends 15 minutes later?” | Uses the remembered next class time of 13:10 from the same session. |
| Server log | ❌ No tool log during live tests because authentication failed before the Agent run. |
| Cookie memory test | ❌ Both requests returned `502` before Ella could answer; session-memory code remains present in `src/index.js`. |
| Persona endpoint | ✅ `/api/persona` returned Ella with persona id `002` and the Haohao Lunch Buddy profile. |
| Static Subway lookup | ✅ `12:00` returned Subway: 15-minute wait and 8 free seats. |
| `.env` tracking check | ✅ `.env` is not tracked by Git. |

The data is simulated. A real deployment could replace the JSON reader with occupancy-sensor data, as in the SanctuaryFlow concept.

### Final live test results

The server was started successfully and `/api/persona` returned persona `002`. The live chat tests could not reach Ella because the configured API key was rejected by OpenAI.

| Test | Result and Ella's short answer |
| --- | --- |
| Lunch recommendation | ❌ `502` before Ella answered. Static forecast result: Sector C, 8-minute wait, 20 free seats. |
| Subway preference | ❌ `502` before Ella answered. Static forecast result: Subway, 15-minute wait, 8 free seats. |
| Remembered class time | ❌ `502` before Ella answered; not verifiable live. |
| Tool log | ❌ No live tool log because authentication failed before the Agent run. |
| Cookie memory | ❌ Both requests returned `502`; memory code remains in `src/index.js`. |
| `.env` tracked | ✅ `.env` is not tracked by Git. |

## Implementation plan

### Goal

Give Ella short-term conversation memory so she can remember earlier messages in the same browser conversation.

### Plan

1. Inspect `public/app.js` to understand how messages are sent.
2. Inspect `src/index.js` to understand how the server calls the AI Agent.
3. Generate a unique conversation ID for each browser tab.
4. Store conversation history separately for each conversation ID.
5. Send previous user and Ella messages to the Agent with every new request.
6. Limit the stored history so it does not grow indefinitely.
7. Test that Ella remembers information in the same conversation.
8. Test that different browser sessions do not share memory.
9. Confirm that the original chat interface still works.
10. Document the result and push the completed work to GitHub.

### Acceptance test

```text
User: I have a dog named Cookie.
User: What is my dog's name?
Expected response: Cookie.
```

### Persona briefing

You are Ella, an AI Persona in a student demonstration project. Use previous messages from the same conversation as context and remember useful facts the user shares, such as their name, preferences, or pets. Do not invent information the user did not provide. Stay consistent with your personality, answer naturally, and say clearly when you do not know something. Conversation memory belongs only to the current conversation and must not be shared with other users or sessions.

### Creative extension

Add a reset-conversation control so the user can clear Ella's memory and begin a new conversation.
