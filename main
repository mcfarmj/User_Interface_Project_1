<script>
  const FEELINGS = ["Happy","Calm","Excited","Focused","Grateful","Proud","Tired","Anxious","Stressed","Sad","Irritable","Lonely"];
  const MS_PER_DAY = 1000*60*60*24;

  let profile = JSON.parse(localStorage.getItem("mw_profile")||"null") || { userName:"", startedOn:"" };
  let userName = profile.userName || "";
  let startedOn = profile.startedOn || "";

  let settings = JSON.parse(localStorage.getItem("mw_settings")||"null") || {
    goalOz: 64, // ounces per day (default 8 cups)
    enabled: { mood:true, photo:true, exercise:true, sleep:true, notes:true },
    theme: "light"
  };

  let entries = JSON.parse(localStorage.getItem("mw_entries")||"null") || [];
  let tab = "today";
  let savedMsg = "";

  function saveProfile(){
    profile = { userName:(userName||"").trim(), startedOn };
    localStorage.setItem("mw_profile", JSON.stringify(profile));
  }
  function saveSettings(){ localStorage.setItem("mw_settings", JSON.stringify(settings)); }
  function saveEntries(){ localStorage.setItem("mw_entries", JSON.stringify(entries)); }

  $: daysSinceStart = startedOn ? Math.max(0, Math.floor((Date.now() - new Date(startedOn).getTime())/MS_PER_DAY)) : 0;
  $: activeDays = [...new Set(entries.map(e=>e.date))].length;
  $: todayKey = new Date().toISOString().slice(0,10);
  $: current = entries.find(e=>e.date===todayKey) || { date:todayKey, waterOz:0, mood:[], photo:"", photoCaption:"", exerciseMin:0, sleepHrs:0, notes:"" };
  let draft = { ...current };

  function addWater(n){ draft.waterOz = Math.max(0, (draft.waterOz||0)+n); }
  function toggleFeeling(f){
    draft.mood = draft.mood || [];
    draft.mood = draft.mood.includes(f) ? draft.mood.filter(x=>x!==f) : [...draft.mood, f];
  }
  function onPhotoChange(e){
    const file = e.target.files?.[0]; if(!file) return;
    const r = new FileReader(); r.onload=()=>draft.photo=r.result; r.readAsDataURL(file);
  }
  function saveToday(){
    const i = entries.findIndex(e=>e.date===todayKey);
    if(i>=0) entries[i] = { ...draft, date:todayKey }; else entries.push({ ...draft, date:todayKey });
    saveEntries(); savedMsg="Saved!"; setTimeout(()=>savedMsg="", 1200);
  }
  function deleteEntry(date){ entries = entries.filter(e=>e.date!==date); saveEntries(); }

  $: avgOz = entries.length ? Math.round((entries.reduce((a,b)=>a+(b.waterOz||0),0)/entries.length)*10)/10 : 0;
  $: daysMet = entries.filter(e=>(e.waterOz||0) >= settings.goalOz).length;
  $: percentMet = entries.length ? Math.round(daysMet/entries.length*100) : 0;

  $: goalPct = Math.max(0, Math.min(100, settings.goalOz ? Math.round((draft.waterOz||0)/settings.goalOz*100) : 0));
</script>

<div class="app {settings.theme}">
  <div class="wrap">
    <h1>Water Log</h1>

    <!-- info cards -->
    <div class="cards">
      <div class="card"><div class="label">Name</div><div class="value">{userName||'—'}</div></div>
      <div class="card"><div class="label">Today</div><div class="value">{new Date().toLocaleDateString()}</div></div>
      <div class="card"><div class="label">Since start</div><div class="value">{daysSinceStart} days</div></div>
      <div class="card"><div class="label">Active days</div><div class="value">{activeDays}</div></div>
    </div>

    <!-- tabs -->
    <div class="tabs">
      <button class:selected={tab==='today'} on:click={()=>tab='today'}>Today</button>
      <button class:selected={tab==='history'} on:click={()=>tab='history'}>History</button>
      <button class:selected={tab==='overview'} on:click={()=>tab='overview'}>Overview</button>
      <button class:selected={tab==='settings'} on:click={()=>tab='settings'}>Settings</button>
    </div>

    {#if tab==='today'}
      <div class="drop-wrap">
        <svg viewBox="0 0 120 160" class="drop">
          <defs>
            <clipPath id="clipDrop">
              <path d="M60 10 C45 35 20 60 20 95 a40 40 0 0 0 80 0 C100 60 75 35 60 10 Z"/>
            </clipPath>
          </defs>
          <path d="M60 10 C45 35 20 60 20 95 a40 40 0 0 0 80 0 C100 60 75 35 60 10 Z"
                fill="#d9f3ff" stroke="#5ab2f5" stroke-width="3"/>
          <g clip-path="url(#clipDrop)">
            <rect x="0" y={160 - (goalPct/100)*140} width="120" height="160" fill="#3aaef7"/>
            <ellipse cx="60" cy={160 - (goalPct/100)*140} rx="50" ry="6" fill="#9edcff"/>
          </g>
          <text x="60" y="90" text-anchor="middle" font-size="20" fill="#075985">{goalPct}%</text>
        </svg>
        <div class="mini">Goal: {settings.goalOz} oz • Today: {draft.waterOz||0} oz</div>
      </div>

      <div class="section">
        <h2>Set Goal (oz/day)</h2>
        <div class="row">
          <input class="num" type="number" min="1" bind:value={settings.goalOz} />
          <button class="btn" on:click={saveSettings}>Save goal</button>
        </div>
      </div>

      <div class="section">
        <h2>Water</h2>
        <div class="row">
          <button class="btn" on:click={()=>addWater(-8)}>-8</button>
          <div class="big">{draft.waterOz||0} oz</div>
          <button class="btn" on:click={()=>addWater(8)}>+8</button>
          <button class="btn" on:click={()=>addWater(16)}>+16</button>
          <button class="btn" on:click={()=>addWater(32)}>+32</button>
        </div>
      </div>

      <!-- the rest stays the same: mood, photo, exercise, sleep, notes... -->
      <!-- (no need to paste again unless you want me to strip those down too) -->

      <div class="row">
        <button class="btn primary" on:click={saveToday}>Save today</button>
      </div>
      {#if savedMsg}<div class="saved">{savedMsg}</div>{/if}
    {/if}

    {#if tab==='overview'}
      <div class="section">
        <h2>Overview</h2>
        <div>Average water: <b>{avgOz}</b> oz</div>
        <div>Days meeting goal ({settings.goalOz} oz): <b>{daysMet}</b> / {entries.length} ({percentMet}%)</div>
      </div>
    {/if}

    {#if tab==='settings'}
      <div class="section">
        <h2>Settings</h2>
        <label>Name <input type="text" bind:value={userName}/></label>
        <label>Started on <input type="date" bind:value={startedOn}/></label>
        <button class="btn primary" on:click={saveProfile}>Save profile</button>
        <h3>Water goal</h3>
        <label><input class="num" type="number" bind:value={settings.goalOz}/> oz/day</label>
        <button class="btn" on:click={saveSettings}>Save settings</button>
      </div>
    {/if}
  </div>
</div>

<style>
  :root{
    --water-bg:#e9f7ff; --water-line:#bfe7ff;
    --water-accent:#3aaef7; --water-accent-dark:#075985;
  }
  .app{min-height:100vh;background:linear-gradient(#e9f7ff,#d9f3ff);color:#0b2b3b}
  .wrap{max-width:420px;margin:0 auto;padding:12px;font-family:system-ui,Arial}
  .cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .card{border:1px solid var(--water-line);border-radius:10px;padding:8px;background:#fff}
  .tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}
  .tabs button{padding:8px;border:2px solid var(--water-accent);border-radius:10px;background:#f2fbff;color:#075985;font-weight:600}
  .tabs button.selected{background:var(--water-accent);color:#fff}
  .section{border:1px solid var(--water-line);border-radius:10px;padding:10px;margin-top:10px;background:#fff}
  .row{display:flex;gap:8px;align-items:center;margin-top:8px}
  .big{font-size:20px;font-weight:bold;min-width:90px;text-align:center;color:var(--water-accent-dark)}
  .num,input,textarea{padding:8px;border-radius:10px;border:1px solid var(--water-line);width:100%;color:#000;background:#fff}
  .btn{padding:8px 10px;border-radius:10px;background:#f2fbff;color:#075985;font-weight:600}
  .primary{background:var(--water-accent);color:#fff}
  .drop-wrap{display:grid;place-items:center;margin-top:6px}
  .drop{width:160px;height:200px}
  .mini{font-size:12px;color:#3b6a82;margin-top:4px;text-align:center}
  .saved{margin-top:6px;font-size:12px;color:green}
</style>
