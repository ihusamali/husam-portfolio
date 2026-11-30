"use client";

import { useEffect, useRef, useState } from "react";

export default function Portfolio() {
  const crowdBackRef = useRef<HTMLCanvasElement>(null);
  const crowdFrontRef = useRef<HTMLCanvasElement>(null);
  const crowdPausedRef = useRef(false);
  const [crowdPaused, setCrowdPaused] = useState(false);
  useEffect(() => {
    const year = document.querySelector("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    const targets = document.querySelectorAll<HTMLElement>(
      ".project-card, .timeline-row, .focus-row, .about-note, .flight-card, .hobby-card, .sports-achievement",
    );
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    targets.forEach((item) => item.classList.add("will-reveal"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".footer-scene");
    const canvases = [crowdBackRef.current, crowdFrontRef.current];
    if (!stage || canvases.some((canvas) => !canvas)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctxs = canvases.map((canvas) => canvas!.getContext("2d"));
    if (ctxs.some((ctx) => !ctx)) return;
    const contexts = ctxs as CanvasRenderingContext2D[];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let last = 0;
    type Walker = { x: number; size: number; phase: number; pace: number; shape: number; lane: number };
    let walkers: Walker[][] = [[], []];
    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvases.forEach((canvas) => {
        if (!canvas) return;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      });
      contexts.forEach((ctx) => ctx.setTransform(dpr, 0, 0, dpr, 0, 0));
      const mobile = width < 600;
      const counts = [Math.max(mobile ? 5 : 8, Math.ceil(width / (mobile ? 82 : 118))), Math.max(mobile ? 4 : 6, Math.ceil(width / (mobile ? 105 : 154)))];
      walkers = counts.map((count, row) => Array.from({ length: count }, (_, i) => ({
        x: i * (width + 180) / count + Math.random() * 32,
        size: row === 0 ? 0.62 + Math.random() * 0.16 : 0.82 + Math.random() * 0.2,
        phase: Math.random() * 7,
        pace: (row === 0 ? 20 : 27) + Math.random() * 12,
        shape: (i + row * 2) % 6,
        lane: mobile ? 0 : i % 2,
      })));
    };
    const drawWalker = (ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, phase: number, shape: number) => {
      const step = Math.sin(phase) * 6;
      const swing = Math.cos(phase) * 3;
      const skin = ["#d7aa8d", "#986b53", "#edc7a6", "#bc8465", "#e0b89a", "#c08c6d"][shape];
      const outfit = ["#f6f5f0", "#252724", "#d6ed71", "#dddcd5", "#e8e6de", "#414541"][shape];
      ctx.save();
      ctx.translate(x, y + Math.abs(Math.sin(phase * 2)) * 1.5);
      ctx.scale(scale, scale);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = "#1b1d1b";
      ctx.fillStyle = skin;
      ctx.beginPath(); ctx.ellipse(0, -76, 9, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#171918";
      if (shape === 0) { ctx.beginPath();ctx.arc(0,-83,10,Math.PI,0);ctx.lineTo(12,-78);ctx.lineTo(-10,-78);ctx.closePath();ctx.fill(); }
      else if (shape === 1) { ctx.beginPath();ctx.moveTo(-9,-77);ctx.quadraticCurveTo(-13,-96,0,-95);ctx.quadraticCurveTo(13,-95,9,-77);ctx.lineTo(12,-61);ctx.quadraticCurveTo(3,-64,0,-80);ctx.quadraticCurveTo(-4,-65,-12,-62);ctx.closePath();ctx.fill(); }
      else if (shape === 2) { for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(-9+(i%4)*6,-88+Math.floor(i/4)*5,4,0,Math.PI*2);ctx.fill();} }
      else if (shape === 3) { ctx.beginPath();ctx.arc(0,-78,11,Math.PI,0);ctx.lineTo(11,-62);ctx.quadraticCurveTo(0,-67,-11,-62);ctx.closePath();ctx.fill(); }
      else if (shape === 4) { ctx.beginPath();ctx.arc(0,-89,5,Math.PI,0);ctx.lineTo(8,-82);ctx.lineTo(-8,-82);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(0,-96,4,0,Math.PI*2);ctx.fill(); }
      else { ctx.beginPath();ctx.moveTo(-9,-81);ctx.quadraticCurveTo(-11,-95,0,-94);ctx.quadraticCurveTo(11,-94,9,-81);ctx.lineTo(15,-70);ctx.quadraticCurveTo(3,-72,0,-82);ctx.quadraticCurveTo(-5,-70,-14,-69);ctx.closePath();ctx.fill(); }
      ctx.fillStyle = "#171918";
      ctx.beginPath();ctx.arc(-3,-76,1,0,Math.PI*2);ctx.arc(3,-76,1,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle = "#171918";ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,-74);ctx.lineTo(-1,-70);ctx.moveTo(-2,-66);ctx.quadraticCurveTo(0,-65,2,-66);ctx.stroke();
      ctx.fillStyle = outfit;
      ctx.lineWidth=1.8;
      ctx.beginPath();ctx.moveTo(-9,-63);ctx.quadraticCurveTo(-17,-62,-18,-51);ctx.lineTo(-16,-28);ctx.quadraticCurveTo(0,-24,16,-28);ctx.lineTo(18,-51);ctx.quadraticCurveTo(17,-62,9,-63);ctx.lineTo(0,-53);ctx.closePath();ctx.fill();ctx.stroke();
      if (shape === 1 || shape === 4) { ctx.fillStyle="#f4f3ee";ctx.beginPath();ctx.moveTo(-5,-61);ctx.lineTo(0,-53);ctx.lineTo(5,-61);ctx.lineTo(2,-44);ctx.lineTo(-2,-44);ctx.closePath();ctx.fill();ctx.stroke(); }
      ctx.strokeStyle="#1b1d1b";ctx.lineWidth=4;
      ctx.beginPath();ctx.moveTo(-13,-56);ctx.quadraticCurveTo(-20+swing,-44,-18+swing,-33);ctx.moveTo(13,-56);ctx.quadraticCurveTo(20-swing,-44,18-swing,-33);ctx.stroke();
      if (shape === 2 || shape === 5) { ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(15,-57);ctx.lineTo(22,-45);ctx.lineTo(21,-29);ctx.stroke();ctx.fillStyle="#deded8";ctx.fillRect(18,-38,7,9); }
      ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-6,-27);ctx.lineTo(-7+step,-8);ctx.lineTo(-11+step,0);ctx.moveTo(6,-27);ctx.lineTo(7-step,-8);ctx.lineTo(12-step,0);ctx.stroke();
      ctx.fillStyle="#1b1d1b";ctx.beginPath();ctx.ellipse(-12+step,0,5,2,-.1,0,Math.PI*2);ctx.ellipse(13-step,0,5,2,.1,0,Math.PI*2);ctx.fill();
      ctx.restore();
    };
    const paint = (time: number) => {
      contexts.forEach((ctx) => ctx.clearRect(0, 0, width, height));
      walkers.forEach((row, rowIndex) => {
        const ctx = contexts[rowIndex];
        const laneBase = rowIndex === 0 ? height * 0.69 : height * 0.94;
        row.forEach((walker) => {
          const span = width + 160;
          const travel = ((walker.x + (rowIndex === 0 ? 1 : -1) * time * walker.pace) % span + span) % span;
          const x = rowIndex === 0 ? travel - 80 : width - travel + 80;
          const y = laneBase - walker.lane * (rowIndex === 0 ? 19 : 24);
          drawWalker(ctx, x, y, walker.size, time * 2 + walker.phase, walker.shape);
        });
      });
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!visible || crowdPausedRef.current) { last = now; return; }
      if (reduced) { paint(0); return; }
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      elapsed += delta;
      paint(elapsed);
    };
    let elapsed = 0;
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    intersection.observe(stage);
    const onVisibility = () => { visible = document.visibilityState === "visible"; };
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); resizeObserver.disconnect(); intersection.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);

  return (
    <>
  
<a className="skip" href="#main">
  Skip to content
</a>

  
<div className="shell mx-auto w-full text-ink">
  
    
  <header className="topbar">
    
      
    <a className="wordmark" href="#top" aria-label="Husam Ali home">
      HA
      <span>
        ·
      </span>
    </a>
    
      
    <nav aria-label="Main navigation">
      
        
      <a href="#work">
        Work
      </a>
      <a href="#about">
        About
      </a>
      <a href="#experience">
        Experience
      </a>
      <a href="#outside">
        Outside
      </a>
      
      
    </nav>
    
      
    <a className="nav-contact" href="mailto:husamali.de@gmail.com">
      Let’s talk 
      <span>
        ↗
      </span>
    </a>
    
    
  </header>
  

    
  <main id="main">
    
      
    <section className="hero" id="top">
      
        
      <div className="hero-copy">
        
          
        <div className="eyebrow">
          <span className="status-dot">
          </span>
           M.Sc. Computer Science · Passau, DE
        </div>
        
          
        <h1>
          Making AI
          <br />
          work 
          <em>
            in the real world.
          </em>
        </h1>
        
          
        <div className="hero-bottom">
          
            
          <p className="intro">
            I’m Husam — an AI software engineer focused on what happens after the model call: resilient backends, low-latency data paths, and interfaces that make intelligent systems useful.
          </p>
          
            
          <div className="hero-actions">
            <a className="button button-dark" href="#work">
              Explore selected work 
              <span>
                ↓
              </span>
            </a>
            <a className="text-link" href="https://www.linkedin.com/in/ihusamali/" target="_blank" rel="noreferrer">
              LinkedIn 
              <span>
                ↗
              </span>
            </a>
          </div>
          
          
        </div>
        
        
      </div>
      
        
      <div className="hero-art" aria-label="An abstract diagram showing an AI agent connected to tools, memory, and telemetry" role="img">
        
          
        <div className="art-label">
          A SYSTEM, NOT A DEMO 
          <span>
            01 / 04
          </span>
        </div>
        
          
        <svg className="system-svg" viewBox="0 0 540 500" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          
            
          <path className="flow flow-one" d="M270 250 C270 166 130 181 130 94" />
          <path className="flow flow-two" d="M270 250 C370 250 410 146 420 99" />
          <path className="flow flow-three" d="M270 250 C360 310 390 385 420 409" />
          <path className="flow flow-four" d="M270 250 C170 315 140 385 130 409" />
          
            
          <circle cx="270" cy="250" r="105" className="orbit orbit-a" />
          <circle cx="270" cy="250" r="76" className="orbit orbit-b" />
          
            
          <circle cx="270" cy="250" r="47" fill="#ec5738" />
          <text x="270" y="244" className="agent-word" textAnchor="middle">
            AGENT
          </text>
          <text x="270" y="264" className="agent-sub" textAnchor="middle">
            REACT LOOP
          </text>
          
            
          <g className="node node-memory">
            <rect x="66" y="52" width="128" height="76" rx="2" />
            <text x="82" y="82" className="node-index">
              01 / MEMORY
            </text>
            <text x="82" y="105" className="node-title">
              Qdrant
            </text>
            <circle cx="175" cy="68" r="3" className="node-dot" />
          </g>
          
            
          <g className="node node-tools">
            <rect x="346" y="52" width="128" height="76" rx="2" />
            <text x="362" y="82" className="node-index">
              02 / TOOLS
            </text>
            <text x="362" y="105" className="node-title">
              MCP servers
            </text>
            <circle cx="455" cy="68" r="3" className="node-dot" />
          </g>
          
            
          <g className="node node-trace">
            <rect x="346" y="371" width="128" height="76" rx="2" />
            <text x="362" y="401" className="node-index">
              03 / TELEMETRY
            </text>
            <text x="362" y="424" className="node-title">
              Trace · metrics
            </text>
            <circle cx="455" cy="387" r="3" className="node-dot" />
          </g>
          
            
          <g className="node node-guard">
            <rect x="66" y="371" width="128" height="76" rx="2" />
            <text x="82" y="401" className="node-index">
              04 / PERMISSIONS
            </text>
            <text x="82" y="424" className="node-title">
              Policy gate
            </text>
            <circle cx="175" cy="387" r="3" className="node-dot" />
          </g>
          
            
          <circle className="pulse" cx="270" cy="250" r="59" />
          
          
        </svg>
        
          
        <div className="art-caption">
          <span>
            Agent Harness / architecture sketch
          </span>
          <span>
            PYTHON · MCP · DOCKER
          </span>
        </div>
        
        
      </div>
      
        
      <div className="hero-index">
        <span>
          01
        </span>
        <span className="rule">
        </span>
        <span>
          ENGINEERING WITH INTENT
        </span>
      </div>
      
      
    </section>
    

      
    <section className="signal-strip" aria-label="Selected experience">
      
        
      <div className="signal">
        <span className="signal-num">
          1M+
        </span>
        <span className="signal-label">
          Google Play downloads
          <br />
          Audio Editor · Funsol
        </span>
      </div>
      
        
      <div className="signal">
        <span className="signal-num">
          10K+
        </span>
        <span className="signal-label">
          Active sessions
          <br />
          Healthcare platform
        </span>
      </div>
      
        
      <div className="signal">
        <span className="signal-num">
          99.9%
        </span>
        <span className="signal-label">
          Reported uptime
          <br />
          Healthcare platform
        </span>
      </div>
      
        
      <div className="signal-note">
        From shipped products
        <br />
        to agent infrastructure 
        <span>
          ↘
        </span>
      </div>
      
      
    </section>
    

      
    <section className="work section" id="work">
      
        
      <div className="section-head">
        <div>
          <span className="section-kicker">
            01 — Selected work
          </span>
          <h2>
            Ideas, made
            <br />
            <em>
              operational.
            </em>
          </h2>
        </div>
        <p className="section-intro">
          AI is most interesting when it has to earn trust: with clear boundaries, useful tools, and a way to understand what happened.
        </p>
      </div>
      
        
      <div className="project-grid">
        
          
        <article className="project-card featured project-agent">
          
            
          <a className="project-hit" href="https://github.com/ihusamali/agent-harness" target="_blank" rel="noreferrer" aria-label="View Agent Harness on GitHub">
          </a>
          
            
          <div className="project-top">
            <span className="project-type">
              OPEN SOURCE · AI ENGINEERING LAB
            </span>
            <span className="project-arrow">
              ↗
            </span>
          </div>
          
            
          <div className="mini-architecture" aria-hidden="true">
            <span className="mini-core">
              agent
            </span>
            <i className="wire w1">
            </i>
            <i className="wire w2">
            </i>
            <i className="wire w3">
            </i>
            <span className="mini-node n1">
              MCP
            </span>
            <span className="mini-node n2">
              memory
            </span>
            <span className="mini-node n3">
              policy
            </span>
          </div>
          
            
          <div className="project-copy">
            <h3>
              Agent Harness
            </h3>
            <p>
              A terminal agent that can use tools, remember useful facts, and work inside a sandbox. MCP tools register beside built-ins; every call passes the same permission gate.
            </p>
            <div className="tags">
              <span>
                Python
              </span>
              <span>
                Docker
              </span>
              <span>
                MCP
              </span>
              <span>
                Qdrant
              </span>
              <span>
                Prometheus
              </span>
            </div>
          </div>
          
            
          <div className="project-foot">
            <span>
              ReAct loop · sub-agents · traces
            </span>
            <span>
              View repository ↗
            </span>
          </div>
          
          
        </article>
        
          
        <article className="project-card project-coding">
          <a className="project-hit" href="https://github.com/ihusamali/coding-agent" target="_blank" rel="noreferrer" aria-label="View Coding Agent on GitHub" />
          <div className="project-top">
            <span className="project-type">OPEN SOURCE · CODING AGENT</span>
            <span className="project-arrow">↗</span>
          </div>
          <div className="coding-flow" aria-hidden="true">
            <span>PLAN</span><i>→</i><span>EXPLORE</span><i>→</i><span>BUILD</span><i>→</i><span>VERIFY</span>
            <b>tests pass <em>·</em> task done</b>
          </div>
          <div className="project-copy">
            <h3>Coding Agent</h3>
            <p>A phase-driven Python agent that explores codebases, edits files, runs tests, and keeps working until verification passes. Available through a CLI, browser IDE, or benchmark runner.</p>
            <div className="tags">
              <span>Python</span><span>ChromaDB</span><span>FastAPI</span><span>HumanEval</span><span>SWE-bench</span>
            </div>
          </div>
          <div className="project-foot">
            <span>96.3% HumanEval · 37% SWE-bench Verified</span>
            <span>View repository ↗</span>
          </div>
        </article>

        <article className="project-card project-sortd">
          
            
          <a className="project-hit" href="https://github.com/ihusamali/sortd-downloads-organizer" target="_blank" rel="noreferrer" aria-label="View sortd on GitHub">
          </a>
          
            
          <div className="project-top">
            <span className="project-type">
              OPEN SOURCE · PYTHON CLI
            </span>
            <span className="project-arrow">
              ↗
            </span>
          </div>
          
            
          <div className="sortd-art" aria-hidden="true">
            <div className="file-stack">
              <b>
                PDF
              </b>
              <b>
                IMG
              </b>
              <b>
                DOC
              </b>
              <b>
                ZIP
              </b>
            </div>
            <span className="sortd-route">
              ↓ classify / route / undo
            </span>
            <div className="folder-row">
              <span>
                Documents
              </span>
              <span>
                Finance
              </span>
              <span>
                Needs review
              </span>
            </div>
          </div>
          
            
          <div className="project-copy">
            <h3>
              sortd
            </h3>
            <p>
              A local-first Downloads organizer. Rules handle the obvious; optional PDF classifiers handle the ambiguous. Every move can be previewed and undone.
            </p>
            <div className="tags">
              <span>
                Python
              </span>
              <span>
                Ollama
              </span>
              <span>
                Gemini
              </span>
              <span>
                SHA-256
              </span>
            </div>
          </div>
          
            
          <div className="project-foot">
            <span>
              Privacy by default · reversible actions
            </span>
            <span>
              View repository ↗
            </span>
          </div>
          
          
        </article>
        
          
        <article className="project-card project-alloy">
          
            
          <a className="project-hit" href="https://alloyscope.vercel.app" target="_blank" rel="noreferrer" aria-label="Explore AlloyScope">
          </a>
          
            
          <div className="project-top">
            <span className="project-type">
              DATA VISUALIZATION · UNIVERSITY PROJECT
            </span>
            <span className="project-arrow">
              ↗
            </span>
          </div>
          
            
          <div className="alloy-art" aria-hidden="true">
            <div className="alloy-grid">
            </div>
            <div className="alloy-cloud cloud-one">
            </div>
            <div className="alloy-cloud cloud-two">
            </div>
            <div className="axis axis-x">
            </div>
            <div className="axis axis-y">
            </div>
            <span className="alloy-label">
              PCA / 250K+ RECIPES
            </span>
            <span className="alloy-legend">
              <i>
              </i>
               Al · Si · Mg · Cu
            </span>
          </div>
          
            
          <div className="project-copy">
            <h3>
              AlloyScope
            </h3>
            <p>
              An interactive browser dashboard for exploring 250,000+ simulated recycled-aluminium recipes. Linked PCA, parallel-coordinate, and correlation views make composition relationships easier to inspect.
            </p>
            <div className="tags">
              <span>
                D3.js
              </span>
              <span>
                Canvas
              </span>
              <span>
                Python
              </span>
              <span>
                Pandas
              </span>
              <span>
                NumPy
              </span>
            </div>
          </div>
          
            
          <div className="project-foot">
            <span>
              Client-side · offline-preprocessed dataset
            </span>
            <span>
              Explore dashboard ↗
            </span>
          </div>
          
          
        </article>
        
          
        <article className="project-card project-wave">
          
            
          <a className="project-hit" href="https://github.com/ihusamali/WaveControl" target="_blank" rel="noreferrer" aria-label="View WaveControl on GitHub">
          </a>
          
            
          <div className="project-top">
            <span className="project-type">
              ANDROID · ON-DEVICE ML
            </span>
            <span className="project-arrow">
              ↗
            </span>
          </div>
          
            
          <div className="wave-art" aria-hidden="true">
            <div className="wave-ring ring-one">
            </div>
            <div className="wave-ring ring-two">
            </div>
            <span className="hand">
              ✳
            </span>
            <div className="gesture-label">
              GESTURE DETECTED 
              <b>
                SWIPE ↑
              </b>
            </div>
          </div>
          
            
          <div className="project-copy">
            <h3>
              WaveControl
            </h3>
            <p>
              Hands-free Android interaction using MediaPipe landmarks, CameraX, and an AccessibilityService. A small experiment in turning perception into useful input.
            </p>
            <div className="tags">
              <span>
                Kotlin
              </span>
              <span>
                MediaPipe
              </span>
              <span>
                CameraX
              </span>
              <span>
                Accessibility
              </span>
            </div>
          </div>
          
            
          <div className="project-foot">
            <span>
              Landmarks → gesture → system action
            </span>
            <span>
              View repository ↗
            </span>
          </div>
          
          
        </article>
        
          
        <article className="project-card project-mobile">
          
            
          <a className="project-hit" href="https://github.com/ihusamali/audio-editor-android" target="_blank" rel="noreferrer" aria-label="Read Audio Editor engineering case study">
          </a>
          
            
          <div className="project-top">
            <span className="project-type">
              PRODUCTION · ANDROID
            </span>
            <span className="project-arrow">
              ↗
            </span>
          </div>
          
            
          <div className="audio-art" aria-hidden="true">
            <div className="audio-meta">
              <span>
                WAVEFORM / 04:28
              </span>
              <span>
                −35% RENDER TIME
              </span>
            </div>
            <div className="waveform">
            </div>
            <div className="playbar">
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
              <i>
              </i>
            </div>
            <div className="audio-ctrl">
              <span>
                00:34
              </span>
              <span className="play">
                ▶
              </span>
              <span>
                04:28
              </span>
            </div>
          </div>
          
            
          <div className="project-copy">
            <h3>
              Audio Editor
            </h3>
            <p>
              Built and maintained at Funsol. FFmpeg pipeline improvements cut rendering time by 35%; the app passed one million Google Play downloads during my tenure.
            </p>
            <div className="tags">
              <span>
                Kotlin
              </span>
              <span>
                FFmpeg
              </span>
              <span>
                DSP
              </span>
              <span>
                Room
              </span>
            </div>
          </div>
          
            
          <div className="project-foot">
            <a href="https://play.google.com/store/apps/details?id=com.app.resort.audio.cutter.music.editor" target="_blank" rel="noreferrer">
              Google Play ↗
            </a>
            <span>
              Engineering case study ↗
            </span>
          </div>
          
          
        </article>
        
        
      </div>
      
        
      <a className="all-work" href="https://github.com/ihusamali?tab=repositories" target="_blank" rel="noreferrer">
        <span>
          More experiments and repositories
        </span>
        <span>
          Explore GitHub ↗
        </span>
      </a>
      
      
    </section>
    

      
    <section className="about section" id="about">
      
        
      <div className="section-head">
        <div>
          <span className="section-kicker">
            02 — The point of view
          </span>
          <h2>
            Useful beats
            <br />
            <em>
              impressive.
            </em>
          </h2>
        </div>
        <p className="section-intro">
          My work sits where applied AI meets product engineering. I care about the part after the model call: permissions, failure modes, latency, and whether the thing helps someone.
        </p>
      </div>
      
        
      <div className="about-grid">
        
          
        <div className="about-note">
          <span className="note-mark">
            “
          </span>
          <p>
            A good system makes its decisions legible — and makes its risky actions hard to take by accident.
          </p>
          <span className="note-byline">
            A principle behind Agent Harness & sortd
          </span>
        </div>
        
          
        <div className="focus-list">
          
            
          <div className="focus-row">
            <span className="focus-number">
              01
            </span>
            <div>
              <h3>
                Applied AI & agents
              </h3>
              <p>
                Tool use, MCP, memory, retrieval, evaluation, permissions, observability.
              </p>
            </div>
            <span className="focus-symbol">
              ↗
            </span>
          </div>
          
            
          <div className="focus-row">
            <span className="focus-number">
              02
            </span>
            <div>
              <h3>
                Full-stack product work
              </h3>
              <p>
                TypeScript, React, Node.js, APIs, and the interfaces around them.
              </p>
            </div>
            <span className="focus-symbol">
              ↗
            </span>
          </div>
          
            
          <div className="focus-row">
            <span className="focus-number">
              03
            </span>
            <div>
              <h3>
                Mobile systems
              </h3>
              <p>
                Kotlin, Android architecture, camera pipelines, background work, media.
              </p>
            </div>
            <span className="focus-symbol">
              ↗
            </span>
          </div>
          
          
        </div>
        
        
      </div>
      
        
      <div className="stack-line">
        <span className="section-kicker">
          Working toolkit
        </span>
        <p>
          <b>
            AI / systems
          </b>
           Python · MCP · Qdrant · Docker · Prometheus    
          <b>
            Product
          </b>
           TypeScript · React · Node.js · PostgreSQL    
          <b>
            Mobile
          </b>
           Kotlin · CameraX · FFmpeg
        </p>
      </div>
      
      
    </section>
    

      
    <section className="experience section" id="experience">
      
        
      <div className="section-head">
        <div>
          <span className="section-kicker">
            03 — Experience & study
          </span>
          <h2>
            Built with
            <br />
            <em>
              people in mind.
            </em>
          </h2>
        </div>
        <p className="section-intro">
          From healthcare workflows to consumer Android apps, I’ve worked across the product surface — data, APIs, interface, and production behavior.
        </p>
      </div>
      
        
      <div className="timeline">
        
          
        <article className="timeline-row">
          <div className="timeline-date">
            2024 — 2025
          </div>
          <div className="timeline-marker">
            <i>
            </i>
          </div>
          <div className="timeline-body">
            <div className="timeline-head">
              <h3>
                Software Engineer, Full-Stack
              </h3>
              <span>
                ETA Devs · Remote, UK
              </span>
            </div>
            <p>
              Owned work across a healthcare platform from database and API to UI. Improved session reliability by 30% and page load times by 25%; built recruitment workflows that reduced manual HR processing by 30%.
            </p>
            <div className="timeline-tags">
              React · Node.js · Firebase · Azure · TypeScript
            </div>
          </div>
        </article>
        
          
        <article className="timeline-row">
          <div className="timeline-date">
            2023 — 2024
          </div>
          <div className="timeline-marker">
            <i>
            </i>
          </div>
          <div className="timeline-body">
            <div className="timeline-head">
              <h3>
                Android Engineer
              </h3>
              <span>
                Funsol Technologies · Islamabad
              </span>
            </div>
            <p>
              Shipped production Android applications with Kotlin, Jetpack, CameraX and FFmpeg. Audio Editor crossed 1M+ downloads; GPS Camera Timestamp passed 100K+ downloads, with a 40% crash reduction reported in the candidate kit.
            </p>
            <div className="timeline-tags">
              Kotlin · MVVM · Coroutines · Room · CameraX · FFmpeg
            </div>
          </div>
        </article>
        
          
        <article className="timeline-row">
          <div className="timeline-date">
            2025 — now
          </div>
          <div className="timeline-marker">
            <i>
            </i>
          </div>
          <div className="timeline-body">
            <div className="timeline-head">
              <h3>
                M.Sc. Computer Science
              </h3>
              <span>
                Universität Passau · Germany
              </span>
            </div>
            <p>
              Focusing on software engineering and distributed systems. Building applied AI projects through university work and in the open.
            </p>
            <div className="timeline-tags">
              Software engineering · Distributed systems · AI engineering lab
            </div>
          </div>
        </article>
        
          
        <article className="timeline-row">
          <div className="timeline-date">
            2019 — 2023
          </div>
          <div className="timeline-marker">
            <i>
            </i>
          </div>
          <div className="timeline-body">
            <div className="timeline-head">
              <h3>
                B.Sc. Computer Science
              </h3>
              <span>
                FAST NUCES · Islamabad
              </span>
            </div>
            <p>
              Final-year project: EVen, a B2B commerce concept combining smart bidding, sentiment analysis, and blockchain-based transactions.
            </p>
            <div className="timeline-tags">
              Computer science · NLP · Flutter · Firebase
            </div>
          </div>
        </article>
        
        
      </div>
      
      
    </section>
    

      
    <section className="outside section" id="outside">
      <div className="outside-intro">
        <div className="outside-title"><span className="section-kicker">04 — Outside the frame</span><h2>Different pace.<br /><em>Same focus.</em></h2></div>
        <p>I’m happiest when I’m moving or making something: camera in hand, drone in the air, or a game underway. Staying active is how I reset and think clearly.</p>
      </div>
      <div className="portrait-story">
        <figure className="portrait-frame">
          <img src="/husam-portrait.jpg" alt="Husam Ali, looking out of frame in a warm, candid portrait" />
          <span className="portrait-stamp">PASSAU · 48°34′N</span>
          <span className="portrait-index">FRAME 01 <i></i> 35 MM</span>
          <span className="portrait-caption">A little perspective changes everything.</span>
        </figure>
        <div className="creative-note">
          <span className="creative-kicker">OFF THE CLOCK / ON THE MOVE</span>
          <h3>Curiosity<br />needs <em>room.</em></h3>
          <p>Some days that means a camera in my hand. Some days it means sending the drone up, finding a line through a landscape, and bringing the view back down to earth.</p>
          <div className="creative-sequence"><span>LOOK</span><i></i><span>FRAME</span><i></i><span>FLY</span></div>
          <div className="creative-foot"><span>PHOTOGRAPHY · VIDEO · AERIAL</span><span>01 / FIELD NOTES</span></div>
        </div>
      </div>
      <div className="sports-block">
        <div className="sports-title"><span className="section-kicker">FIELD NOTES / 02</span><h3>My head works<br /><em>better in motion.</em></h3><p>I play a lot of sports to stay fit and clear my head. Football is my game; badminton is a close second. The rest keep me curious and moving.</p></div>
        <div className="sports-list" aria-label="Sports and activities"><span>01 <b>Football</b><i>Captain · tournament finalist</i></span><span>02 <b>Badminton</b><i>Regular game</i></span><span>03 <b>Volleyball · hockey</b><i>When there’s a team</i></span><span>04 <b>Running · hiking</b><i>Outside, at my pace</i></span></div>
        <aside className="sports-achievement"><span className="achievement-label">ON THE PITCH</span><div className="achievement-mark">2ND</div><p>Captained my football team to runner-up in a local tournament. I also play university Uni-Liga tournaments.</p><span className="achievement-foot">LOCAL FINALIST · UNI-LIGA PLAYER</span></aside>
      </div>
    </section>

    <section className="closeout">
      
        
      <div className="closeout-orbit" aria-hidden="true">
        <i>
        </i>
        <i>
        </i>
        <i>
        </i>
        <b>
          HA
        </b>
      </div>
      
        
      <span className="section-kicker">
        05 — Next chapter
      </span>
      
        
      <h2>
        Let’s build something
        <br />
        <em>
          that holds up.
        </em>
      </h2>
      
        
      <p>
        Looking for Werkstudent opportunities in applied AI / AI engineering, and Master’s thesis collaborations in AI or software systems. Open to full-stack roles on teams building AI-enabled products; available up to 20 hours per week during semester and full-time during breaks.
      </p>
      
        
      <div className="closeout-actions">
        <a className="button button-light" href="mailto:husamali.de@gmail.com">
          Start a conversation 
          <span>
            ↗
          </span>
        </a>
        <a href="https://www.linkedin.com/in/ihusamali/" target="_blank" rel="noreferrer" className="close-link">
          Connect on LinkedIn ↗
        </a>
      </div>
      
      
    </section>
    
    
  </main>
  

    
  <footer className="footer">
    <div className="footer-info">
      <div><a className="footer-name" href="#top">Husam Ali<span>.</span></a><p>AI Software Engineer<br />Passau, Germany</p></div>
      <div><span className="footer-label">EXPLORE</span><a href="#work">Selected work</a><a href="#about">Point of view</a><a href="#experience">Experience</a><a href="#outside">Outside the frame</a></div>
      <div><span className="footer-label">GET IN TOUCH</span><a className="footer-email" href="mailto:husamali.de@gmail.com">husamali.de@gmail.com ↗</a><span className="footer-copy">© <span id="year">2026</span> Husam Ali</span></div>
    </div>
    <div className="footer-signoff"><span>See you around.</span><button className="crowd-toggle" type="button" aria-pressed={crowdPaused} onClick={() => { crowdPausedRef.current = !crowdPausedRef.current; setCrowdPaused(crowdPausedRef.current); }}>{crowdPaused ? "Resume the crowd" : "Pause the crowd"} <b>{crowdPaused ? "▶" : "Ⅱ"}</b></button><a href="#top">Back to top <b>↑</b></a></div>
    <div className="footer-scene" aria-label="An illustrated crowd passes Husam beneath his name">
      <div className="footer-scene-name" aria-hidden="true">HUSAM.</div>
      <canvas ref={crowdBackRef} className="crowd-canvas crowd-back" aria-hidden="true" />
      <svg className="footer-character" viewBox="0 0 180 370" role="img" aria-label="An ink illustration of a person in a cap and jacket">
        <ellipse cx="90" cy="360" rx="52" ry="5" fill="#d7d7d2" />
        <path d="M52 205 Q45 222 42 272 L36 344 Q51 354 68 345 L82 270 L88 345 Q104 355 122 346 L118 267 Q117 225 110 205Z" fill="#20211f" stroke="#151614" strokeWidth="3" />
        <path d="M56 211 L78 238 L89 222 L101 238 L114 211 L107 197 L63 197Z" fill="#f5f4ef" stroke="#20211f" strokeWidth="3" />
        <path d="M56 206 Q39 211 31 232 L17 285 Q22 297 34 294 L57 254 L65 227 M111 207 Q129 210 139 233 L151 275 Q146 287 135 281 L115 250 L108 226" fill="#20211f" stroke="#151614" strokeWidth="5" strokeLinejoin="round" />
        <path d="M59 106 Q60 72 90 72 Q121 72 121 108 L117 160 Q113 188 91 194 Q68 188 62 158Z" fill="#b77d5f" stroke="#20211f" strokeWidth="3" />
        <path d="M57 102 Q54 69 81 56 Q113 43 132 76 L141 97 L92 88 Q76 93 57 102Z" fill="#1d201e" stroke="#151614" strokeWidth="4" strokeLinejoin="round" />
        <path d="M61 96 Q93 87 135 98 L149 106 Q104 106 62 111Z" fill="#1d201e" stroke="#151614" strokeWidth="3" />
        <path d="M69 133 Q75 130 80 134 M101 134 Q108 129 114 133" fill="none" stroke="#20211f" strokeWidth="3" strokeLinecap="round" />
        <path d="M80 163 Q91 170 103 162" fill="none" stroke="#20211f" strokeWidth="3" strokeLinecap="round" />
        <path d="M69 354 L66 362 Q48 368 30 363 L33 353 M106 354 L111 362 Q130 368 146 362 L142 353" fill="#d6ed71" stroke="#20211f" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <canvas ref={crowdFrontRef} className="crowd-canvas crowd-front" aria-hidden="true" />
    </div>
    <div className="footer-caption"><span>FINALLY, A LITTLE MOVEMENT ON MY WEBSITE.</span><div><a href="https://github.com/ihusamali" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/ihusamali/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:husamali.de@gmail.com">Email ↗</a></div></div>
  </footer>
  
  
</div>


    </>
  );
}
