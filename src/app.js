const steps = [
  {
    title: "Purchase Requisition",
    code: "ME51N",
    role: "Department requester",
    summary: "The admin department raises a purchase requisition for 40 ergonomic office chairs required for a new training room.",
    inputs: ["Material ERG-CHAIR-01", "Quantity 40", "Plant 1000", "Required date 10 May 2026"],
    actions: ["Enter item details", "Assign cost center", "Submit for release"],
    outputs: ["PR 1000004312", "Release status pending", "Budget reservation"]
  },
  {
    title: "Source Determination",
    code: "ME41 / ME47",
    role: "Purchase officer",
    summary: "The purchasing team sends RFQs and compares supplier quotations to select the best commercial and delivery option.",
    inputs: ["Approved PR", "Vendor list", "Delivery terms"],
    actions: ["Create RFQ", "Maintain quotations", "Compare price and delivery"],
    outputs: ["RFQ 6000000190", "Selected vendor V-1009", "Negotiated price INR 3,700"]
  },
  {
    title: "Purchase Order",
    code: "ME21N",
    role: "Purchase officer",
    summary: "A purchase order is created with pricing, tax, delivery schedule, material group, and account assignment.",
    inputs: ["Accepted quotation", "Vendor master", "Purchasing organization 1000"],
    actions: ["Create PO with reference", "Check conditions", "Release PO"],
    outputs: ["PO 4500007821", "Net value INR 1,48,000", "Output sent to vendor"]
  },
  {
    title: "Goods Receipt",
    code: "MIGO",
    role: "Store executive",
    summary: "The store team receives the chairs, verifies quantity and condition, and posts the goods receipt against the PO.",
    inputs: ["PO 4500007821", "Delivery challan", "Quality check note"],
    actions: ["Post GR movement type 101", "Update stock", "Create material document"],
    outputs: ["Material document 5000012460", "Stock increased by 40", "GR/IR credited"]
  },
  {
    title: "Invoice Verification",
    code: "MIRO",
    role: "Accounts payable",
    summary: "Accounts payable verifies the vendor invoice against the PO and goods receipt before posting vendor liability.",
    inputs: ["Vendor invoice INV-9280", "PO and GR reference", "Tax amount"],
    actions: ["Run three-way match", "Post invoice", "Clear GR/IR difference"],
    outputs: ["Invoice document 5105600791", "Vendor liability posted", "Payment block removed"]
  },
  {
    title: "Vendor Payment",
    code: "F110",
    role: "Finance team",
    summary: "The payment program selects the open vendor item, generates the payment proposal, and posts payment after approval.",
    inputs: ["Due invoice", "Bank details", "Payment terms"],
    actions: ["Run payment proposal", "Approve payment run", "Post outgoing payment"],
    outputs: ["Payment document 2000045118", "Vendor balance cleared", "Bank account credited"]
  },
  {
    title: "Audit Closure",
    code: "ME23N / FBL1N",
    role: "Process owner",
    summary: "The process owner reviews the complete document chain to confirm that procurement, inventory, and finance records match.",
    inputs: ["PR, PO, GR, invoice, payment", "Approval logs", "Accounting documents"],
    actions: ["Review document flow", "Validate postings", "Archive evidence"],
    outputs: ["Closed P2P cycle", "Audit trail complete", "Cycle time reported"]
  }
];

const documents = [
  ["PR", "1000004312", "Internal demand document created by the admin department."],
  ["RFQ", "6000000190", "Supplier request used to collect and compare quotations."],
  ["PO", "4500007821", "Legally relevant purchasing document sent to vendor V-1009."],
  ["GR", "5000012460", "Material document confirming receipt of 40 office chairs."],
  ["IR", "5105600791", "Invoice verification document posted after three-way match."],
  ["PAY", "2000045118", "Outgoing payment document clearing vendor liability."],
  ["STOCK", "1000-SL01", "Inventory update in plant 1000 and storage location SL01."],
  ["AUDIT", "P2P-2026-04", "Final review reference for complete procurement evidence."]
];

let activeIndex = 0;

const timeline = document.getElementById("timeline");
const stepDetail = document.getElementById("stepDetail");
const documentGrid = document.getElementById("documentGrid");
const progressValue = document.getElementById("progressValue");
const radialProgress = document.getElementById("radialProgress");
const currentStepText = document.getElementById("currentStepText");
const statusLabel = document.getElementById("statusLabel");
const advanceBtn = document.getElementById("advanceBtn");

function listItems(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function renderTimeline() {
  timeline.innerHTML = steps
    .map((step, index) => `
      <button class="step-button${index === activeIndex ? " active" : ""}" type="button" data-index="${index}">
        <span class="step-number">${index + 1}</span>
        <span>
          <span class="step-title">${step.title}</span>
          <span class="step-meta">${step.role}</span>
        </span>
        <span class="step-code">${step.code}</span>
      </button>
    `)
    .join("");

  timeline.querySelectorAll(".step-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeIndex = Number(button.dataset.index);
      render();
    });
  });
}

function renderDetail() {
  const step = steps[activeIndex];
  stepDetail.innerHTML = `
    <div class="detail-top">
      <div>
        <p class="eyebrow">Step ${activeIndex + 1} of ${steps.length}</p>
        <h3>${step.title}</h3>
      </div>
      <span class="detail-code">${step.code}</span>
    </div>
    <p class="detail-summary">${step.summary}</p>
    <div class="info-columns">
      <section class="info-box">
        <h4>Inputs</h4>
        <ul>${listItems(step.inputs)}</ul>
      </section>
      <section class="info-box">
        <h4>SAP Actions</h4>
        <ul>${listItems(step.actions)}</ul>
      </section>
      <section class="info-box">
        <h4>Outputs</h4>
        <ul>${listItems(step.outputs)}</ul>
      </section>
    </div>
  `;
}

function renderDocuments() {
  documentGrid.innerHTML = documents
    .map(([type, number, description]) => `
      <article class="doc-card">
        <span>${type}</span>
        <h3>${number}</h3>
        <p>${description}</p>
      </article>
    `)
    .join("");
}

function updateProgress() {
  const percent = Math.round(((activeIndex + 1) / steps.length) * 100);
  progressValue.textContent = `${percent}%`;
  radialProgress.style.background = `conic-gradient(var(--mint) ${percent}%, #e5eaef 0)`;
  currentStepText.textContent = steps[activeIndex].summary;
  statusLabel.textContent = percent === 100 ? "Completed" : "In Progress";
}

function render() {
  renderTimeline();
  renderDetail();
  updateProgress();
}

advanceBtn.addEventListener("click", () => {
  activeIndex = (activeIndex + 1) % steps.length;
  render();
});

renderDocuments();
render();
