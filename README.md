# Edu Bots – Real Scrape 0-5k Edu Creators (Matura/Exam Prep)

## Setup
```bash
cd ~/Desktop/edu_bots
npm i
cp .env.example .env  # Add REDDIT_USER_AGENT if Reddit
```

## Run
- TikTok: `npm run scrape:tiktok -- LANG=PL SUBJECT=matematyka`
- IG: `npm run scrape:ig -- LANG=PL SUBJECT=fizyka`
- YT: `npm run scrape:yt -- LANG=PL SUBJECT=chemia`
- Reddit: `npm run scrape:reddit -- LANG=PL`
- All: `npm run orchestrator -- LANG=PL`

Output: LEADS_[LANG]_[SUBJECT].csv (name,followers,bio,contact,link)

Langs: PL/EN/DE/ES/FR/PT/IT/AR/NL/TR etc.
Subjects: matematyka/fizyka/chemia/biologia/historia/polski etc.

Stealth: Playwright headless + jitter.
Filter: 0-5k followers, bio 'lekcje/matura/teacher/prep'.
