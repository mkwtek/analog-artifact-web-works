// In-depth samples for the process page (Version B).
// The "Fixes to my website" path uses Hub City Shine\'s existing website (a business that already has a site and needs fixes), and follows it from review to quote to fix,
// so each sample builds on the one before it. Keyed by step title; flow.js uses these in place of the shorter ones.

// One finding in the site review: priority pill, what I found, why it matters, and the fix
const find=(pri,t,found,why,fix)=>`<li class="fd"><span class="pri ${pri}">${{hi:'Fix first',md:'Fix soon',lo:'When you can',keep:'Keep',rep:'Replace'}[pri]}</span><h4>${t}</h4>${found?`<p><b>What I found:</b> ${found}</p>`:''}<p><b>Why it matters:</b> ${why}</p><p><b>${pri==='keep'?'Suggestion':pri==='rep'?'Replace with':'Fix'}:</b> ${fix}</p></li>`;

// One line in the test report: check, result, and what happened
const res=(t,ok,note)=>`<li class="tr"><span class="pri ${ok?'ok':'md'}">${ok?'Passed':'Found and fixed'}</span><h4>${t}</h4><p>${note}</p></li>`;

// The company chart, shared by the in-column version (vertical tree) and the desktop pop-up (horizontal umbrella)
const ORG=h=>`<div class="org${h?' h':''}">
<div class="org-top"><span class="pri keep">Company</span><b>Hub City Car Care LLC</b><small>The company itself, registered with the state. Everything below runs under it.</small></div>
<ul class="org-dbas">
<li><span class="pri lo">DBA</span><b>Hub City Shine</b><small>Mobile car wash and detailing. The first business.</small></li>
<li><span class="pri lo">DBA</span><b>Hub City Epoxy Floors</b><small>A future business under the same company. Some work needs its own license.</small></li>
<li><span class="pri lo">DBA</span><b>Hub City Auto Repair</b><small>Another future business. Riskier work can change the plan, so ask an attorney or CPA.</small></li>
</ul>
<p class="note"><b>LLC</b> (limited liability company): the business registered with the state. <b>DBA</b> ("doing business as"): a name the company does business under. One company can run several businesses, each with its own name.</p></div>`;

// Logo ideas plus the AI explainer, shown in the pop-up
const LOGO=()=>J.find(j=>j.t==='Logo ideas').x()+`<div class="ailogo">
<h4>These ideas were made with AI</h4>
<p>AI-generated images are often a good starting point for ideas and rough looks. Most of the time, though, they need editing and refinement to be usable, like fixing garbled lettering, blurry edges and odd details.</p><p>There\'s also the question of ownership. Under current U.S. law, art made entirely by AI can\'t be copyrighted, and writing the prompts doesn\'t count. Your AI tool\'s terms may say you own what it makes, but a company\'s terms can\'t create a copyright the law doesn\'t recognize. If a logo comes straight out of an AI tool, someone else could likely copy it.</p>
<h4>How I make it yours</h4>
<ul class="check"><li><b>Rework it:</b> once you pick a direction, I make real creative changes in graphic design programs, like the layout, shapes, lettering, colors and details, so the final logo reflects a person\'s choices, not just a prompt.</li><li><b>Redraw it as vector art:</b> clean artwork that stays sharp at any size, from a business card to a sign or a shirt.</li><li><b>Keep the paper trail:</b> you get the final files plus the working files and earlier versions, which show the human work in your design.</li></ul>
<p>Small tweaks may not be enough. The more of the final logo that comes from a person\'s creative choices, the stronger the case for copyright. <b>Trademark</b> is a separate protection for a logo that identifies your business, handled by the U.S. Patent and Trademark Office (USPTO).</p>
<p class="note">I\'m not a lawyer, and this isn\'t legal advice. I can\'t promise a design will qualify for copyright or trademark. If protecting your logo matters to your business, talk to an intellectual property attorney. <a href="ai-logo-copyright.html">Read more about AI logos and copyright</a></p></div>`;

// Site review of Hub City Shine's existing website, shown in the pop-up
const REVIEW=()=>`<div class="audit">
<p class="ah"><b>For this example, imagine Hub City Shine already had a website and wanted it fixed instead of building a new one.</b><br>Site: Hub City Shine\'s existing website<br>What I checked: phones, speed, accessibility, Google search setup, forms, links and security.</p>
<ul class="sum" aria-label="Summary"><li><b>3</b> things to keep</li><li><b>8</b> things to fix</li><li><b>2</b> things to replace</li></ul>
<h4 class="grp">Fix</h4><ol class="fds">
${find('hi','The contact form fails on phones','Tapping Send on an iPhone shows an error, and the message never arrives.','People asking to book a wash or about a detail can\'t reach you, and you never know they tried.','Repair the form, then send test messages from an iPhone, an Android phone and a computer.')}
${find('hi','The phone number can\'t be tapped','The number at the top is part of a picture, not text.','On a phone, people have to remember it and type it in. Many won\'t. Screen readers, used by people who are blind, can\'t read it at all.','Make it real text that calls you when tapped.')}
${find('hi','Light gray text is hard to read','Service descriptions are light gray on white, a contrast of 2.9 to 1. Accessibility guidelines (WCAG AA) ask for at least 4.5 to 1.','It\'s hard to read outside on a phone or with tired eyes, and it\'s one of the most common accessibility problems.','Darken the text color. The layout stays the same.')}
${find('md','Slow on phones','The photos on the home page are full camera size, about 4 MB each.','Slow pages lose visitors, and speed is one of the things Google looks at.','Resize and compress the photos. They\'ll look the same and load much faster.')}
${find('md','6 broken links','Links to an old price list PDF and a past promotion go to "Page not found."','Dead ends make a site look abandoned.','Update or remove each link.')}
${find('md','Photos have no descriptions','14 of 18 photos have no description (alt text).','Screen reader users hear "image" and nothing else, and Google can\'t tell what the photos show.','Write a short description for each photo.')}
${find('lo','Every page has the same title','Every browser tab and Google result says "Home."','Google shows page titles in search results, so people can\'t tell your pages apart.','Give each page its own title and description.')}
${find('lo','The copyright year says 2019','','Visitors notice, and some wonder if you\'re still open.','Update it, and set it to change on its own each year.')}
</ol>
<h4 class="grp">Keep</h4><ol class="fds">
${find('keep','Customer reviews','','Real reviews build trust faster than anything you can say about yourself.','Keep them, and move them higher on the home page.')}
${find('keep','Your own before and after photos','','Before and after photos of cars you\'ve cleaned beat stock photos.','Keep them. They just need resizing (see "Slow on phones").')}
${find('keep','The services and prices page','','It\'s clear, easy to follow and the page people visit most.','Keep the layout. Only the text color changes.')}
</ol>
<h4 class="grp">Replace</h4><ol class="fds">
${find('rep','The booking add-on','It hasn\'t been updated in three years.','Add-ons that aren\'t updated anymore are a common way websites get hacked, and it could stop working after the next update.','A supported booking tool. I\'ll compare a few options and their costs with you first.')}
${find('rep','The rotating photo slider','Five full-screen photos rotate on the home page and push your service area and phone number out of view.','Most visitors want to know if you come to them, how to reach you and how to book. Sliders slow the page and hide all three.','One strong before and after photo, with your service area, phone number and Book a wash button right on top.')}
</ol></div>`;

// Quote built from the site review, shown in the pop-up
const QUOTE=()=>`<div class="slip price-quote">
<p>Based on the site review. Each line has its own price, so you can approve all of it or just part.</p>
<h4>Fix first</h4><ul><li>Repair the contact form and test it on phones and computers</li><li>Turn the phone number into real text that calls when tapped</li><li>Darken the light gray text to pass accessibility guidelines</li></ul>
<h4>Fix soon</h4><ul><li>Resize and compress the home page photos</li><li>Fix or remove the 6 broken links</li><li>Write descriptions for 14 photos</li></ul>
<h4>When you can</h4><ul><li>Give each page its own title and description for Google</li><li>Update the copyright year so it changes on its own</li></ul>
<h4>Quoted separately</h4><ul><li>Replace the booking add-on, after we choose a tool together</li><li>Replace the photo slider with one photo, service area, phone and Book a wash button</li></ul>
<p class="qf"><b>Included with every fix:</b> testing on phones and computers, and a short list of what changed. Nothing starts until you say yes.</p></div>`;

// Before and after of the private copy, shown in the pop-up
const PRIVATE=()=>`<div class="ba2">
<figure><figcaption>Before (your live site)</figcaption><div class="mk bad"><div class="mkh"><b>Hub City Shine</b><span class="pic" aria-label="Phone number shown as a picture">(425) 555-0142 <i>1</i></span></div><p class="gray">Mobile car wash and detailing. We come to you, at home or at work. <i>2</i></p><div class="mkf"><span>Your message</span><button type="button" tabindex="-1" aria-hidden="true">Send</button><p class="err">Something went wrong. <i>3</i></p></div></div></figure>
<figure><figcaption>After (private copy, only you can see it)</figcaption><div class="mk good"><div class="mkh"><b>Hub City Shine</b><a href="#" tabindex="-1" onclick="return false">Call (425) 555-0142 <i>1</i></a></div><p>Mobile car wash and detailing. We come to you, at home or at work. <i>2</i></p><div class="mkf"><span>Your message</span><button type="button" tabindex="-1" aria-hidden="true">Send</button><p class="okm">Thanks! Your message was sent. <i>3</i></p></div></div></figure>
</div>
<ol class="chg2"><li><b>Phone number:</b> now real text. Tap it on a phone to call.</li><li><b>Text color:</b> the old light gray measured 2.9 to 1. The new dark color is well above the 4.5 to 1 minimum, so it\'s easy to read and passes accessibility guidelines.</li><li><b>Contact form:</b> repaired. Test messages from an iPhone, an Android phone and a computer all arrived.</li></ol>
<p class="note">I send you a private link to look it over. Once you approve, the changes go to your live site.</p>`;

// Care request board and monthly checkup, shown in the pop-up
const CARE=()=>`<div class="kan2"><div><b>To do</b><p><span>Update holiday hours</span><small>Asked by text. Done before the holiday.</small></p></div><div><b>In progress</b><p><span>Add 6 new photos</span><small>Resizing them so the page stays fast.</small></p></div><div><b>Done</b><p><span>Change two prices</span><small>Updated the same day.</small></p><p><span>Monthly checkup</span><small>See below.</small></p></div></div>
<p class="note"><b>Included changes:</b> depending on the care plan, a set number of changes or feature requests, like the price updates and new photos above, are covered by the monthly or yearly cost.</p><h4>What a monthly checkup covers</h4><ul class="check"><li>Updates installed and the site tested after</li><li>Checked after browser and phone updates, and fixed if anything broke</li><li>Security fixes applied</li><li>Backups checked</li><li>Every form tested</li><li>Broken links found and fixed</li><li>Speed and accessibility rechecked</li><li>A short summary sent to you</li></ul>`;

const RICH={

// Company setup: one LLC at the top, with each business name (DBA) branching off it on a dotted line.
// Keeps the original notes on licenses and riskier work. Called with h=true for the wide, horizontal "umbrella" version.
'Set up the company':()=>`<div data-pop="org"></div>`+law,

// Job and receipt log: opens in the pop-up too (a wide table needs the room). Keeps the "Add a sample job" demo button.
'Get organized':()=>`<div data-pop="log"></div>`,

// Tax calendar: opens in the pop-up (same calendar and notes as before)
'Taxes and due dates':()=>`<div data-pop="tax"></div>`,

// Logo ideas (opens in the pop-up): the AI-made ideas to pick from, then what AI means for owning a logo and how I make it legally yours.
// Wording matches the site's AI logo page (ai-logo-copyright.html), so the two never disagree.
'Logo ideas, if you need one':()=>`<div data-pop="logo"></div>`,

// Site review (opens in the pop-up): an audit of Hub City Shine\'s existing website (a business that already has a site and needs fixes)
'Look at what you have':()=>`<div data-pop="review"></div>`,

// Quote (opens in the pop-up): built from the review above, grouped the same way, no surprises
'Get a quote':()=>`<div data-pop="quote"></div>`,

// Private copy: a before and after of the same part of the Hub City Shine site, with numbered changes
'Fix it on a private copy':()=>`<div data-pop="private"></div>`,

// Feature list (real Hub City Shine features), now with what each one does
'Feature requests':()=>`<div class="feat" data-feat><div>${[['Booking tool','Customers pick a service, day and time, and you get the request.'],['English / Español','Every page in both languages, with a switch at the top.'],['Before & after slider','Drag to show a car before and after a detail.'],['Call & text buttons','One tap to call or text you from a phone.']].map(([f,d])=>`<label><input type="checkbox" value="${f}"><span><b>${f}</b><br><small>${d}</small></span></label>`).join('')}</div><div class="mini"><b>Your site</b><ul></ul></div></div><p class="note">Anything outside the original plan gets its own price, and you approve it before I build it.</p>`,

// Accounts: what each piece is, whose name it's in, and what I set up
'Domain, hosting and email':()=>tabs([
['Domain','<b>Your web address</b>, like yourbusiness.com. Registered in your name, so it\'s always yours. It renews every year, and I note the renewal date for you.'],
['Hosting','<b>The computer (server) where your website lives</b>, so people can reach it any time. In your name. I set it up, turn on backups and add the secure connection (the lock icon in the browser).'],
['DNS','<b>The directory</b> that tells the internet where your website and email are. I handle these settings and keep a copy, so nothing gets lost if you ever switch companies.'],
['Email','<b>An address at your own domain</b>, like you@yourbusiness.com. I set up the records that help keep your mail out of spam folders, and test it by sending to Gmail and Outlook.']]),

// Test report: what was checked, the result, and what was fixed
'Test everything':()=>`<div class="audit"><p class="ah"><b>Sample test report</b><br>You get this before launch.</p><ol class="fds">
${res('Keyboard only',0,'The menu couldn\'t be opened without a mouse. Fixed, and every link and button now works with the keyboard.')}
${res('Screen readers',0,'Three booking form fields had no labels, so screen readers announced "edit text" with no name. Labels added.')}
${res('Color contrast',1,'All text meets accessibility guidelines. The lowest is 5.4 to 1, and the minimum is 4.5 to 1.')}
${res('Speed on a phone',0,'Large photos slowed the home page. Resized and compressed, so the page loads much faster.')}
${res('Google search setup',1,'Every page has its own title and description, and Google has the list of pages (sitemap).')}
${res('Forms',1,'Test requests from an iPhone, an Android phone and a laptop all arrived.')}
${res('Links',1,'Every link checked. None broken.')}
${res('Phones, tablets and browsers',0,'A button\'s text wrapped badly in Safari on a small iPhone. Fixed. Also checked Chrome, Firefox and Edge.')}
</ol></div>`,

// Launch: what happens before and right after the switch, then the approval
'Approve and launch':()=>`<div class="launch" data-launch><h4>Before launch</h4><ul class="check"><li>You give the final okay</li><li>I back up your old site, if you have one</li><li>Old page addresses point to the new pages, so links and Google results still work</li></ul><h4>Launch day</h4><ul class="check"><li>Connect your domain to the new site</li><li>Turn on the secure connection (the lock icon)</li><li>Test every form on the live site</li><li>Send Google the list of pages</li></ul><button type="button" class="btn go">I approve it</button><p role="status"></p></div>`,

// Handoff: what you receive, then the practice list
'Handoff and training':()=>`<div class="ho"><h4>What you get</h4><ul class="check"><li>Every login, in your name: domain, hosting and email</li><li>Your files: logo in every format, photos and the website\'s code</li><li>A short guide with pictures for the changes you\'ll make most</li><li>A list of what renews, when, and about how much it costs</li></ul><h4>What we practice together, on your own site</h4>${ck('h',['Change a price','Add or swap a photo','Update your hours for a holiday','Find and answer form messages','Reset a password','Know who to call for what'])}</div>`,

// Marketing: what each option includes
'Marketing and social':()=>tabs([
['Print','<ul class="check"><li>Business cards, front and back</li><li>Flyers and door hangers</li><li>Signs and vehicle magnets</li><li>Everything matches your website</li><li>Print-ready files for the printer you choose</li><li>Ad graphics and text in your site\'s style, for online classified ads and local listings</li></ul>'],
['Google','<ul class="check"><li>A Google Business Profile in your name, so you can show up on Google Maps</li><li>Hours, services, photos and service area filled in</li><li>Linked to your website and booking</li><li>How to ask for reviews and answer them</li></ul>'],
['Social','<ul class="check"><li>Business pages on the platforms your customers use</li><li>Profile and cover graphics that match your brand</li><li>A few post designs you can reuse</li><li>Set up in your name</li></ul>'],
['Merch','<p>Your brand on things people use and keep. A few of the options:</p><ul class="check two"><li>Shirts, hoodies and hats</li><li>Stickers, pins and patches</li><li>Tote bags and backpacks</li><li>Blankets and towels</li><li>Mugs and tumblers</li><li>Barware and glassware</li><li>Candles</li><li>Playing cards and puzzles</li><li>Phone cases and notebooks</li></ul><ul class="check"><li>Art prepared for each way it gets made: screen printing, embroidery, engraving or printing</li><li>Help ordering from a print shop or a print-on-demand service</li></ul>']]),

// Care: a request board with real-looking detail, plus what a monthly checkup covers
'Ongoing care':()=>`<div data-pop="care"></div>`
};

// Pop-ups: samples that need more room than a page column (the company chart and the job and receipt log).
// Their "See a sample" link opens one shared window on every screen size instead of opening in place.
// Uses the browser's own dialog: keyboard focus moves into it, Escape closes it, and focus returns to the link.
const sum=a=>a.reduce((t,r)=>t+r[2],0);
const JOBS=[['Mar 3','Exterior wash',50,'Cash'],['Mar 4','Full detail',175,'Zelle'],['Mar 6','Interior clean',90,'Card'],['Mar 8','Exterior wash',50,'Venmo'],['Mar 9','Full detail',175,'Card']];
const RCPT=[['Mar 2','Soap and wax',64,'Supplies'],['Mar 2','Microfiber towels',28,'Supplies'],['Mar 5','Gas for the van',45,'Vehicle'],['Mar 7','Pressure washer repair',120,'Equipment']];
const tbl=(cap,h,rows,attr='')=>`<div class="scroll"><table><caption>${cap}</caption><thead><tr>${h.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody ${attr}>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>$${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div>`;
const POP={
org:['Sample company setup',()=>ORG(true)],
logo:['Sample logo ideas',LOGO],
review:['Sample site review',REVIEW],
quote:['Sample quote for Hub City Shine',QUOTE],
private:['Sample before and after',PRIVATE],
care:['Sample request board',CARE],
tax:['Sample tax calendar',()=>J.find(j=>j.t==='Taxes and due dates').x()],
log:['Sample job and receipt log',()=>`<div class="log"><p>One sheet for jobs and one for receipts. About ten minutes a week: add the week\'s jobs and snap a photo of each receipt.</p>
<div class="logjobs">${tbl('Jobs',['Date','Job','Paid','How'],JOBS,'data-rows')}<button type="button" data-addrow>Add a sample job</button></div>
${tbl('Receipts',['Date','What','Cost','Type'],RCPT)}
<ul class="sum" aria-live="polite"><li>Jobs: <b data-tj>$${sum(JOBS)}</b></li><li>Receipts: <b>$${sum(RCPT)}</b></li><li>Kept: <b data-tk>$${sum(JOBS)-sum(RCPT)}</b></li></ul>
<h4>Folders</h4><ul class="check"><li>Receipts, with a photo of every one</li><li>Invoices and payments</li><li>Taxes</li><li>Licenses and permits</li></ul>
<p class="note">This is a demo. Anything you add here isn\'t saved or sent anywhere.</p></div>`]};
const popDlg=document.createElement('dialog');
popDlg.className='orgdlg';popDlg.setAttribute('aria-labelledby','pop-h');
document.body.append(popDlg);
// Clicking Close (the X in the top corner or the button at the bottom), or the dark area outside the window, closes it
popDlg.addEventListener('click',e=>{if(e.target===popDlg||e.target.closest('.dlgclose button,.dlgx button'))popDlg.close()});
document.addEventListener('click',e=>{const sm=e.target.closest('summary');const ph=sm&&sm.parentElement.querySelector('[data-pop]');if(!ph)return;
e.preventDefault();const pk=ph.dataset.pop;
// The X sits first so it's in the top corner; it stays in view while a long pop-up scrolls (see .dlgx in process.css)
// Pop-up title: from samples.js, or made from the link text ("See a sample plan" becomes "Sample plan")
const [t,body]=POP[pk]||[sm.textContent.replace(/^See (an? )?/,'').replace(/^sample of the questions/,'sample questions').replace(/^./,c=>c.toUpperCase()),POPX[pk]];popDlg.innerHTML=`<p class="dlgx"><button type="button" aria-label="Close">&times;</button></p><h2 id="pop-h" tabindex="-1">${t}</h2>${body()}<p class="dlgclose"><button type="button" class="btn">Close</button></p>`;popDlg.showModal();
// Start at the top: put keyboard focus on the title (not the Close button at the bottom) and scroll up
popDlg.querySelector('#pop-h').focus();popDlg.scrollTop=0});
// When "Add a sample job" adds a row, update the Jobs and Kept totals to match
document.addEventListener('click',e=>{const b=e.target.closest('.log [data-addrow]');if(!b)return;const lg=b.closest('.log');
const jobs=[...lg.querySelectorAll('[data-rows] tr')].reduce((t,r)=>t+ +r.cells[2].textContent.replace('$',''),0);
lg.querySelector('[data-tj]').textContent='$'+jobs;lg.querySelector('[data-tk]').textContent='$'+(jobs-sum(RCPT))});

// ---------------------------------------------------------------------------
// Real Hub City Shine material (from the project's own questionnaire and setup plan), rewritten as general samples.
// California-only fees and rules are left out, since this page speaks to clients anywhere.
// ---------------------------------------------------------------------------

// Questionnaire: the real "Questions for your website" page, then the look-and-feel questions, in two tabs
const QS=()=>`<p>The questions I'd send you, in a page you fill out on your phone. Answer what you know and skip the rest. Hub City Shine's questionnaire was in English and Spanish, and one tap sent the answers back to me by text or email.</p>`
+tabs([
['About your business',
 radios('qp','How do customers pay you? Check every one you take.',['Cash','Zelle','Venmo','Cash App','Apple Pay','Credit or debit card'],'checkbox')
 // Prices: empty boxes by vehicle size, so the site can list "Starting at" prices
 +`<fieldset><legend>Your starting prices by vehicle size</legend><div class="scroll"><table class="qtab"><thead><tr><th>Service</th><th>Car</th><th>SUV</th><th>Truck or van</th></tr></thead><tbody>${['Exterior wash','Interior clean','Full detail'].map(s=>`<tr><td>${s}</td>${['car','SUV','truck or van'].map(v=>`<td><input type="text" inputmode="decimal" aria-label="${s}, ${v} price"></td>`).join('')}</tr>`).join('')}</tbody></table></div></fieldset>`
 +radios('qx','What extras do you do?',['Pet hair removal','Odor removal','Headlight restoration','Wax','Clay bar','Engine bay cleaning','Seat and carpet shampoo'],'checkbox')
 +radios('qw','Water and power?',['I bring my own','I need the customer\'s water','I need the customer\'s power outlet','I need both','Waterless or rinseless wash'])
 +`<label class="oth">What cities do you want to work in?<input type="text" name="qc"></label><label class="oth">Anything else?<input type="text" name="qa"></label>`],
['Look and feel',quiz()]]);

// Phased plan: the real Phase 0 to 4 setup plan, in general terms. Phase 0 is a working checklist.
const PHASES=()=>`<p class="note"><b>Made for Hub City Shine.</b> Every plan is tailored to the client and the business, so yours will fit your own needs.</p><p>Every step comes with plain instructions, a link to the right official website and what it costs. Free and cheap steps come first, so you can start lean and add the rest as the work comes in.</p>
<h4>Phase 0: Get started, almost free</h4><p class="note">When: right now.</p>
${ck('p0',['Set up how customers pay you','Start a sheet for every job, payment and expense','Put every business date in one calendar, with reminders','Take before and after photos of every job, for the website'])}
<h4>Phase 1: Make it official</h4><p class="note">When: within your first month of paid jobs.</p>
<ul class="check"><li>Pick the company name and check it isn't taken</li><li>File the company (LLC) with the state</li><li>Get its free tax ID number (EIN) from the IRS. Free, so never pay a website for it.</li><li>Register the business name (DBA)</li><li>Open a business bank account</li><li>City business license</li><li>Insurance, before the first big job</li><li>Google Business Profile, so you show up on Google Maps</li></ul>
<h4>Phase 2: Licenses in other cities</h4><p class="note">When: you start taking jobs in cities that require their own.</p>
<h4>Phase 3: Add the next business</h4><p class="note">When: you're ready. It's one more business name under the same company, not a whole new company.</p>
<h4>Phase 4: If you hire helpers</h4><p class="note">When: you need the help. Payroll, taxes and insurance rules change once you have employees, so this is a good time to bring in a CPA.</p>
<p><b>You don't have to do it alone.</b> Stuck on a step? We can do it together on a video call, on screen.</p>
<p class="note">This is a demo. Anything you check here isn't saved or sent anywhere.</p>`+law;

// Responsibilities: the real "You're the boss now" section, federal rules only
const BOSS=()=>`<p class="note"><b>Made for Hub City Shine.</b> Every plan is tailored to the client and the business, so yours will fit your own needs.</p><p>It's your business. I'll help and guide you, but you're the one responsible for doing all of this, on time, every time.</p>
<h4>Taxes every 3 months</h4><ul class="check"><li>Nobody takes taxes out of your pay like at a regular job. You pay them yourself, usually four times a year.</li><li>On top of income tax, you pay self-employment tax (Social Security and Medicare), the part an employer used to pay.</li><li>A common rule of thumb: put 25% to 30% of every payment into a separate savings account just for taxes, and don't touch it.</li></ul>
<h4>Every year</h4><ul class="check"><li>File your tax returns, including any the company needs</li><li>Pay any yearly state fees and renew your licenses</li><li>As the business grows, a CPA (accountant) saves money and headaches</li></ul>
<h4>If you don't pay or don't file</h4><ul class="check"><li>Penalties and interest that grow every month</li><li>The state can suspend the company, and you lose its protection until everything is paid</li><li>Willfully not filing or not paying federal taxes is a crime</li></ul>
<h4>Treat it like a job</h4><ul class="check"><li>Put a reminder in your phone for every date</li><li>Update your jobs and expenses every week, not at the end of the year</li></ul>
<h4>You can't just walk away</h4><ul class="check"><li>Even if you stop working, the company can keep owing fees and returns until you officially close it</li></ul>
<h4>The upsides</h4><ul class="check"><li>You set your own prices and your own schedule</li><li>The profit is yours</li><li>Business costs like supplies and mileage lower the taxes you owe</li><li>You can grow into more businesses under the same company</li></ul>
<h4>Check off what makes sense to you</h4>${ck('r',['I know taxes are mine to pay','I have a plan to set money aside','The dates are in my calendar','I know closing the company takes paperwork'])}
<p class="note">This is a demo. Anything you check here isn't saved or sent anywhere.</p>`+law;

// Company setup extras: why one company with several names, and what to keep in mind
const ORGWHY=`<h4>Why one company with several names?</h4><ul class="check"><li><b>Cheaper:</b> state fees are usually charged per company, so one company with three names costs less than three companies.</li><li><b>Easy to grow:</b> a new business is one more registered name, not a whole new company.</li><li><b>Less paperwork:</b> one tax ID, one set of company filings.</li><li>It's how my own business is set up: Broken Compass Collective LLC is the company, and Analog Artifact Web Works is a name it does business under.</li></ul>
<h4>What to keep in mind</h4><ul class="check"><li>The businesses share one company. If one gets sued, the money and equipment of all of them can be at risk. Your personal things stay protected. A riskier business can move into its own company later.</li><li>Keep each business's money and receipts separate.</li><li>Sign contracts and invoices with both names, like "Hub City Car Care LLC, dba Hub City Shine".</li></ul>`;

// Register the new pop-ups and point the steps at them (RICH entries win over the step's own sample)
POP.qs=['Sample questionnaire',QS];
POP.phases=['Sample plan in phases',PHASES];
POP.boss=['Sample: what you\'re taking on',BOSS];
POP.org=['Sample company setup',()=>ORG(true)+ORGWHY+`<p class="note"><b>Made for Hub City Shine.</b> Every plan is tailored to the client and the business, so yours will fit your own needs.</p>`];
RICH['Talk it through']=()=>`<div data-pop="qs"></div>`;
RICH['Plan it in phases']=()=>`<div data-pop="phases"></div>`;
RICH['Know what you\'re taking on']=()=>`<div data-pop="boss"></div>`;
