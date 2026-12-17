import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import promo from "../assets/mystique-promo.png";
import figma from "../assets/mystique-figma.png";
import welcomeFlow from "../assets/automation/mystique-welcome-email.png";
import welcomeEmail from "../assets/mystique-welcome-email-preview.jpg";

const FIGMA_URL =
  "https://www.figma.com/design/37MeqRi0g1QgZwJXfy4zzM/Mystique-Resto---Lounge-%E2%80%93-Website";

const MystiqueEmail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="detail case">
      <Link to="/" className="back">← Back to portfolio</Link>
      <p className="case-kicker">Marketing · Email Marketing · 2026</p>
      <h1>Mystique Resto &amp; Lounge<span className="accent">.</span></h1>
      <p className="lead">
        An email sign-up journey for a restaurant &amp; lounge in Milton, ON. Guests
        join the <em>Mystique List</em> in the restaurant or on the website, get 10% off their
        next visit by email, and then hear about specials, events and holiday menus.
        I designed each part of the sign-up journey and automated the welcome email.
      </p>

      <div className="case-stack">
        {["Email Marketing", "Mailchimp", "Make.com", "Gmail", "Canva", "Figma", "WordPress", "Elementor", "Claude"].map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>

      <h2>The problem</h2>
      <p>
        Mystique had no direct way to reach guests after they left. The goal was to turn people
        who already eat there into email subscribers, and give them a reason to come back.
      </p>

      <h2>How it works</h2>
      <ol className="case-steps">
        <li><span><strong>In the restaurant:</strong> a poster asks guests to scan a QR code, which takes them to the website to join the Mystique List for 10% off their next visit.</span></li>
        <li><span><strong>On the website:</strong> the redesigned site has its own "Join the Mystique List" sign-up section, so online visitors can join too.</span></li>
        <li><span><strong>Mailchimp:</strong> new sign-ups land in the Mystique audience in Mailchimp.</span></li>
        <li><span><strong>Make.com:</strong> every hour, a scenario checks Mailchimp for new subscribers and sends each one a personalised welcome email from Gmail with their 10% off.</span></li>
        <li><span><strong>At the table:</strong> the guest shows the email to their server to use the discount, and from then on gets Mystique's emails about specials, events and holiday menus.</span></li>
      </ol>

      <h2>1 · In-store poster (Canva)</h2>
      <p>
        The poster brings the offer into the restaurant. It uses the brand's dark green and gold, puts the
        offer in the first line, and makes the QR code big enough to scan from across the table.
        The small print says how the discount works ("Your 10% off arrives by email. Show it to
        your server."), so staff don't have to explain it.
      </p>
      <p>
        <strong>How I built it:</strong> I started from a blank canvas rather than a template,
        working in Canva with Claude. I took the colours, fonts and logo from the restaurant's
        existing branding so the poster matches the website and menu, and pointed the QR code at
        the website's sign-up section.
      </p>
      <figure className="case-shot" style={{ maxWidth: 460 }}>
        <img src={promo} alt="Mystique poster: Join the Mystique List, scan to sign up and get 10% off your next visit, with a QR code above a burger and fries" />
        <figcaption>"Join the Mystique List" poster, designed in Canva</figcaption>
      </figure>

      <h2>2 · Website redesign (Figma)</h2>
      <p>
        I redesigned the full website in Figma: Home, Menu, Gallery and Visit pages, each in a
        desktop and a mobile version. The Home page ends with a "Join the Mystique List" section
        with the same 10% offer, so the website brings in subscribers as well as the restaurant.
      </p>
      <p>
        <strong>How I built it:</strong> I started by studying the old website and kept what
        already worked: its typography, colours and overall branding. I redesigned the layout and
        structure around them in Figma, then moved on to building it. The new site is being built
        in WordPress with Elementor, using Claude connected to Elementor through its MCP server,
        and is almost finished.
      </p>
      <figure className="case-shot">
        <img src={figma} alt="Figma file with the Mystique website redesign: Home, Menu, Gallery and Visit pages in desktop and mobile versions" />
        <figcaption>Home, Menu, Gallery and Visit pages, desktop and mobile</figcaption>
      </figure>
      <a href={FIGMA_URL} target="_blank" rel="noreferrer" className="ghost-btn">Open the Figma file ↗</a>

      <h2>3 · Welcome email automation (Make.com)</h2>
      <p>
        The welcome email is sent automatically, so nobody at the restaurant has to keep track
        of new sign-ups. The Make.com scenario runs every hour: it watches the Mystique audience
        in Mailchimp for new subscribers, and a filter passes each one on to a Gmail step that
        sends the welcome email with the 10% off.
      </p>
      <p>
        <strong>How I built it:</strong> The scenario has two modules. Mailchimp's
        "Watch Subscribers" module is the trigger, scheduled to run every hour. Between it and
        Gmail's "Send an email" module sits a filter that only lets through people who have
        subscribed to the list. The guest's first name from Mailchimp is mapped into the email,
        so every welcome is personal.
      </p>
      <figure className="case-shot">
        <img src={welcomeFlow} alt="Make.com scenario 'Mystique – Welcome email (10% off)': Mailchimp Watch Subscribers, a filter, then Gmail Send an email, scheduled every hour and active" />
        <figcaption>The live Make.com scenario: Mailchimp → filter → Gmail</figcaption>
      </figure>

      <h2>4 · The welcome email</h2>
      <p>
        The email greets each guest by name ("Welcome to the Mystique list, Abelaash"), confirms
        the gift, and puts the 10% off in its own box so it's easy to show at the table. Under
        that, it explains how to use the offer, invites guests to follow @mystiqueresto on
        Instagram, and gives them buttons to view the menu and get directions. It ends with the
        address, opening hours, phone number and parking, so guests have everything they need to
        plan the visit.
      </p>
      <p>
        <strong>How it's built:</strong> the email uses the same dark green and gold as the
        poster and website, so all three feel like one brand. The guest's name comes from
        Mailchimp through the Make scenario.
      </p>
      <figure className="case-shot" style={{ maxWidth: 560 }}>
        <img src={welcomeEmail} alt="Mystique welcome email: Welcome to the Mystique list, Abelaash, with a 10% off box, how to use it, View the menu and Get directions buttons, and visit details" />
        <figcaption>The welcome email a new subscriber receives</figcaption>
      </figure>

      <h2>Skills shown</h2>
      <ul>
        <li>Email list growth and lead capture</li>
        <li>Offer design (sign-up incentive)</li>
        <li>Print design for in-store promotion</li>
        <li>Web and UI/UX design</li>
        <li>Marketing automation with Make.com and Mailchimp</li>
        <li>Email design and personalisation</li>
        <li>Building with AI: Claude in Canva and Claude with the Elementor MCP</li>
      </ul>

      <a href="/#work" className="ghost-btn">See all work →</a>
    </div>
  );
};

export default MystiqueEmail;
