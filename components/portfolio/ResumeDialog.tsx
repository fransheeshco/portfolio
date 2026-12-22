"use client";

import { Copy, ExternalLink, Printer, X } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export function ResumeDialog({ triggerClassName = "button-primary", triggerLabel = "Open résumé" }: { triggerClassName?: string; triggerLabel?: string }) {
  const [open, setOpen] = useState(false);
  const resumeDocument = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKeyDown); };
  }, [open]);

  async function copyResume() {
    if (!resumeDocument.current) return;
    await navigator.clipboard.writeText(resumeDocument.current.innerText);
    toast.success("Résumé copied as plain text.");
  }
  return <>
    <button type="button" className={triggerClassName} onClick={() => setOpen(true)}>{triggerLabel} {triggerClassName === "button-primary" && <ExternalLink size={16} />}</button>
    {open && createPortal(<div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
      <section className="resume-modal" role="dialog" aria-modal="true" aria-labelledby="resume-dialog-title">
        <header className="modal-header"><div><span>Document viewer</span><h2 id="resume-dialog-title">Francis Cejas · Résumé</h2></div><div className="modal-actions"><button type="button" onClick={copyResume}><Copy size={16} /> Copy text</button><button type="button" onClick={() => window.print()}><Printer size={16} /> Print</button><a href="/Francis-Cejas-Resume.pdf" target="_blank" rel="noreferrer" aria-label="Open PDF"><ExternalLink size={16} /></a><button type="button" className="icon-button" aria-label="Close résumé" onClick={() => setOpen(false)}><X size={18} /></button></div></header>
        <article className="resume-document" ref={resumeDocument}>
          <header>
            <h3>Francis Cejas</h3>
            <p>
              0966-043-5766<br />
              <a href="mailto:francisn.cejas@gmail.com">francisn.cejas@gmail.com</a><br />
              <a href="https://www.linkedin.com/in/francis-nelson-cejas" target="_blank" rel="noreferrer">linkedin.com/in/francis-nelson-cejas</a><br />
              <a href="https://github.com/fransheeshco" target="_blank" rel="noreferrer">github.com/fransheeshco</a>
            </p>
          </header>

          <section>
            <h4>Education</h4>
            <div className="resume-entry">
              <div>
                <strong>Mindanao State University - Iligan Institute of Technology</strong>
                <span>Expected July 2027</span>
              </div>
              <div>
                <p>Bachelor of Science in Computer Science (GPA: 1.56 — 1.00 Highest)</p>
                <span>Iligan City, Lanao Del Norte</span>
              </div>
            </div>
          </section>

          <section>
            <h4>Experience</h4>
            <div className="resume-entry">
              <div>
                <strong>Lobside Pickleball Court Booking System</strong>
                <span>October 2026 – November 2026</span>
              </div>
              <div>
                <p>Freelance Client Project - Full-stack Software Engineer</p>
                <span>Remote</span>
              </div>
              <ul>
                <li>Engineered a transaction-safe serverless booking platform spanning 21 API operations and 10 AWS Lambda functions, using API Gateway, conditional DynamoDB transactions, idempotency keys, and optimistic concurrency control to prevent double bookings and duplicate payment decisions.</li>
                <li>Designed an atomic manual-GCash verification workflow that updates booking status, payment state, slot ownership, revenue totals, audit history, and notification jobs in a single DynamoDB transaction, using SHA-256 proof deduplication and version checks to preserve payment integrity.</li>
                <li>Prevented double bookings by atomically reserving selected court slots with 10-minute checkout holds using conditional DynamoDB transactions, automatically releasing expired holds for other customers.</li>
              </ul>
            </div>
            <div className="resume-entry">
              <div>
                <strong>Mata Technologies</strong>
                <span>June 2026 – Aug 2026</span>
              </div>
              <div>
                <p>Software Engineer Intern</p>
                <span>Cebu City, Cebu</span>
              </div>
              <ul>
                <li>Python-based WordPress-to-Webflow migration pipeline with schema-aware validation, field mapping, and Webflow API integration to migrate structured content into relational CMS collections.</li>
                <li>Built a Python pipeline that extracted metadata and tracked sources for 498 images, organizing 433 gallery-photo records into 238 photo sets and generating verification reports for the resulting mappings.</li>
                <li>Integrated backend APIs with reusable forms and keyboard-responsive bottom sheets for profile updates, and replaced hard-coded geographic and language options with standardized data packages.</li>
              </ul>
            </div>
          </section>

          <section>
            <h4>Projects</h4>
            <div className="resume-entry">
              <strong>Transformer-based Rhythm-aware Chart Encoding and Rendering System</strong>
              <p>PyTorch, Torchaudio, NumPy, FFmpeg, Python</p>
              <ul>
                <li>Enabled Transformer-ready audio analysis at 100 frames per second across 80 Mel bands by building a PyTorch/Torchaudio pipeline for decoding, mono conversion, 44.1 kHz resampling, and multi-resolution log-Mel extraction.</li>
                <li>Designed a Gradio interface supporting audio uploads, difficulty configuration, progressive chart previews, and downloadable rhythm-chart JSON.</li>
                <li>Expanded the AutoOsu-derived training dataset nearly 4×, from approximately 1,126 to 4,504 samples, by implementing data-augmentation and preprocessing techniques across diverse musical patterns.</li>
              </ul>
            </div>
            <div className="resume-entry">
              <strong>EuroMineNet: Satellite Change Detection for Mine Expansion</strong>
              <p>Python, PyTorch, Rasterio, NumPy</p>
              <ul>
                <li>Built early-fusion and Siamese ResNet-18 U-Nets to segment newly expanded mining areas from paired satellite images and annual footprint labels.</li>
                <li>Improved macro F1 from 0.6135 to 0.6493 with the Siamese U-Net across 17 held-out year pairs at Sweden’s Björkdal Gold Mine, averaged over three matched training seeds.</li>
                <li>Benchmarked four input configurations across five unseen mines. Combining Sentinel-2 optical imagery with Sentinel-1 radar raised Siamese expansion F1 from 13.75% to 17.72%, with a 0.21% false-alarm rate on stable ground.</li>
                <li>Built a browser demo that accepts paired GeoTIFF uploads and displays both models’ expansion masks side by side with pixel-level disagreement metrics.</li>
              </ul>
            </div>
          </section>

          <section>
            <h4>Technical Skills</h4>
            <p>
              <strong>Languages:</strong> Python, TypeScript, JavaScript<br />
              <strong>Frameworks/Libraries:</strong> React, Node.js, Express, Flask, NextJS<br />
              <strong>Cloud/Data:</strong> AWS Lambda, API Gateway, DynamoDB, CloudWatch, PostgreSQL, Supabase<br />
              <strong>Tools:</strong> Git/GitHub, Docker, Vercel
            </p>
          </section>
        </article>
      </section>
    </div>, document.body)}
  </>;
}
