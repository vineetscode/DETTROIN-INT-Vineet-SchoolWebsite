/* ==========================================================================
   EXCELLENCE INTERNATIONAL SCHOOL - ADMISSIONS & FEE ESTIMATOR MODULE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAdmissionModal();
  initFeeEstimator();
  initCurriculumTabs();
});

/* 1. Admission Enquiry Modal Handlers */
function initAdmissionModal() {
  const modalBackdrop = document.getElementById('admissionModal');
  const openButtons = document.querySelectorAll('.open-admission-modal');
  const closeButtons = document.querySelectorAll('.close-modal');
  const form = document.getElementById('admissionForm');
  const successToast = document.getElementById('formSuccessToast');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modalBackdrop) {
        modalBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (modalBackdrop) {
        modalBackdrop.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        modalBackdrop.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const parentName = document.getElementById('parentName')?.value;
      const studentName = document.getElementById('studentName')?.value;
      const studentGrade = document.getElementById('studentGrade')?.value;
      const phone = document.getElementById('studentPhone')?.value;
      const email = document.getElementById('studentEmail')?.value;

      if (!parentName || !phone) {
        alert('Please fill in all mandatory fields.');
        return;
      }

      // Try sending to Vercel Serverless API
      try {
        await fetch('/api/admissions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ parentName, studentName, grade: studentGrade, phone, email })
        });
      } catch (err) {
        console.warn('API endpoint unavailable, falling back to client mode:', err);
      }

      // Display success feedback inside modal
      form.style.display = 'none';
      if (successToast) {
        successToast.style.display = 'block';
      }

      setTimeout(() => {
        if (modalBackdrop) {
          modalBackdrop.classList.remove('active');
          document.body.style.overflow = '';
          // Reset form after closing
          form.reset();
          form.style.display = 'block';
          if (successToast) successToast.style.display = 'none';
        }
      }, 3000);
    });
  }
}

/* 2. Interactive Fee Structure Estimator */
function initFeeEstimator() {
  const gradeSelect = document.getElementById('feeGradeSelect');
  const transportCheckbox = document.getElementById('feeTransportCheck');
  const daycareCheckbox = document.getElementById('feeDaycareCheck');
  const siblingCheckbox = document.getElementById('feeSiblingCheck');
  const feeDisplay = document.getElementById('estimatedFeeAmount');
  const detailsDisplay = document.getElementById('feeDetailsBreakdown');

  const baseFees = {
    'playgroup': 2500,
    'nursery': 2800,
    'kg': 3200,
    'primary': 4200,
    'middle': 5000
  };

  function calculateFee() {
    if (!gradeSelect || !feeDisplay) return;

    const grade = gradeSelect.value;
    let base = baseFees[grade] || 3500;
    const isSibling = siblingCheckbox && siblingCheckbox.checked;
    
    if (isSibling) {
      base = Math.round(base * 0.9);
    }

    let transport = transportCheckbox && transportCheckbox.checked ? 1200 : 0;
    let daycare = daycareCheckbox && daycareCheckbox.checked ? 1800 : 0;

    const totalMonthly = base + transport + daycare;
    feeDisplay.textContent = `₹${totalMonthly.toLocaleString('en-IN')}`;

    if (detailsDisplay) {
      const discountText = isSibling ? ' (10% Sibling Discount Applied)' : '';
      detailsDisplay.textContent = `Tuition Fee: ₹${base}${discountText} | Transport: ₹${transport} | Daycare: ₹${daycare}`;
    }
  }

  if (gradeSelect) gradeSelect.addEventListener('change', calculateFee);
  if (transportCheckbox) transportCheckbox.addEventListener('change', calculateFee);
  if (daycareCheckbox) daycareCheckbox.addEventListener('change', calculateFee);
  if (siblingCheckbox) siblingCheckbox.addEventListener('change', calculateFee);

  // Initial calculation
  calculateFee();
}

/* 3. Curriculum Tab Switching */
function initCurriculumTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const pane = document.getElementById(targetTab);
      if (pane) pane.classList.add('active');
    });
  });
}
