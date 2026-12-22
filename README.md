# BARQ
Lightweight Multiplayer Browser FPS


For hosting:

Download server.cjs and START.bat and run the bat. 

Enter your server hosting services tunnel URL into your browser!
Have your friends enter the same URL!

Quick match!


----

BARQ v4  /  ATYAB 004
In bot matches you have 2.5 seconds of spawn protection. Firing ends it early. Bots patrol, check last known positions and fire in short bursts.
Open BARQ.html in Edge or Chrome. Play Bots > Start Match uses five Competitive bots and a 50-kill target. Change maps, color skins, difficulty, bot count or target before starting. Pulse is the current weapon. Every other machine is an opponent.

Space jumps. Red arcs point toward incoming fire at the time of impact and rotate with your view. Bottom means behind you. A jump can dodge level shots, but opponents can aim up.

WASD moves, mouse aims, left click fires one shot every 180 ms at most. Three hits eliminate. Escape pauses practice. The HUD shows your score, the high score and the target. A silent two-second ADHAN break occurs at half score or half time, whichever comes first (150 seconds for unlimited rounds). Choose 2:30 and 30 kills for a short round. First to the target wins, or the leader at timeout. Ties are draws. The next map starts four seconds later.

Set matchSettings in server.cjs to {limit:30,duration:150} for shorter live rounds and restart the server. By default Quick Match uses free for all to 50 with automatic colors and map rotation. Team deathmatch remains disabled in the modes table. For development, the shared engine in BARQ.html drives both local and server matches.

QUICK MATCH
Extract the entire zip. On Windows install Node.js LTS from https://nodejs.org/ if needed, then double-click START.bat. On other platforms run node server.cjs in the extracted folder. No npm packages needed.
Open http://localhost:8080 in two browser windows to try two players. Select Quick Match in both and click Enter Arena. For a trusted LAN use the host's LAN IP instead of localhost on the second PC. Keep the server window open while playing. Stop with Ctrl+C.

The server listens on all interfaces. Use a trusted network only. One room accepts 2–8 humans. Players join ongoing games. No bots in live rooms. Disconnected players time out after eight seconds. Live play continues while the menu is open. The server uses HTTP polling and is intended for low latency local testing. There is no public hosting, account system, or protection against abuse. Do not expose it directly to the internet.

