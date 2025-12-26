# DemoMed Assessment Project

Structured Node.js implementation for patient risk scoring with modular code and CLI.

## Requirements
- Node.js \>= 18
- API Key available as environment variable `ASSESSMENT_API_KEY` (defaults to the provided session key).

## Commands

Dry run:

```powershell
npm start
```

Submit results (consumes an attempt):

```powershell
npm run submit
```

## Project Structure
- src/config.js: Base URL, headers, and limits
- src/lib: Utilities (sleep, HTTP, parsers, risk)
- src/services: Data fetch, assessment, submission
- src/cli/run.js: CLI entrypoint

## Environment
Optionally set the API key:

```powershell
$env:ASSESSMENT_API_KEY = "your-key"
```
