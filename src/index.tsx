import { Hono } from "hono";
import { renderer } from "./renderer";
import {
  DashboardIcon,
  PipelineIcon,
  TaskIcon,
  UsersIcon,
  SearchIcon,
  ImportIcon,
  ExportIcon,
  SettingsIcon,
  ArrowUpIcon,
  PlusIcon,
} from "./components/Icons";

const app = new Hono();
app.use(renderer);

// ==================== CLIENT-SIDE SCRIPT ====================

const ClientScript = () => (
  <script
    dangerouslySetInnerHTML={{
      __html: `
    // ========== SEARCH & FILTER ==========
    function initSearch() {
      document.querySelectorAll('.search-input').forEach(input => {
        input.addEventListener('input', function(e) {
          filterTableRows(e.target.value.toLowerCase().trim());
        });
      });
    }

    function filterTableRows(query) {
      document.querySelectorAll('tbody tr').forEach(row => {
        const text = row.textContent?.toLowerCase() || '';
        row.style.display = query === '' || text.includes(query) ? '' : 'none';
      });
    }

    // ========== TASK CHECKBOX TOGGLE ==========
    function initTaskCheckbox() {
      document.querySelectorAll('.task-checkbox').forEach(cb => {
        cb.style.cursor = 'pointer';
        cb.addEventListener('click', function() {
          const row = this.closest('tr');
          const isChecked = this.classList.toggle('checked');
          row.classList.toggle('completed', isChecked);
          
          const statusEl = row.querySelector('.task-status');
          if (statusEl) {
            statusEl.className = 'task-status ' + (isChecked ? 'done' : 'in-progress');
            statusEl.textContent = isChecked ? 'Done' : 'In Progress';
          }
          updateProgressStats();
        });
      });
    }

    function updateProgressStats() {
      const rows = document.querySelectorAll('tbody tr');
      const completed = document.querySelectorAll('tbody tr.completed').length;
      const total = rows.length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      
      const progressFill = document.querySelector('.progress-fill');
      const progressValue = document.querySelector('.progress-value');
      if (progressFill) progressFill.style.width = percentage + '%';
      if (progressValue) progressValue.textContent = percentage + '%';
      
      document.querySelectorAll('.stat-value').forEach(stat => {
        const label = stat.nextElementSibling?.textContent;
        if (label === 'Completed') stat.textContent = completed;
        if (label === 'Completion Rate') stat.textContent = percentage + '%';
        if (label === 'Selesai') stat.textContent = completed;
      });
    }

    // ========== TASK STATUS UPDATE ==========
    function updateTaskStatus(select) {
      const row = select.closest('tr');
      const newStatus = select.value;
      
      // Update select class for styling
      select.className = 'status-select ' + newStatus;
      
      // Update row styling
      if (newStatus === 'done') {
        row.classList.add('completed');
      } else {
        row.classList.remove('completed');
      }
      
      // Update checkbox
      const checkbox = row.querySelector('.task-checkbox');
      if (checkbox) {
        checkbox.classList.toggle('checked', newStatus === 'done');
      }
      
      updateProgressStats();
    }

    // ========== TAB FILTERING ==========
    function initTabs() {
      document.querySelectorAll('.tab').forEach(tab => {
        tab.style.cursor = 'pointer';
        tab.addEventListener('click', function() {
          document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
          this.classList.add('active');
          
          // Check if using data-status (recruitment) or text-based (jobdesk)
          const dataStatus = this.getAttribute('data-status');
          const filterText = this.textContent.toLowerCase().trim();
          
          document.querySelectorAll('tbody tr').forEach(row => {
            const rowStatus = row.getAttribute('data-status');
            const taskStatus = row.querySelector('.task-status')?.textContent?.toLowerCase() || '';
            
            // For recruitment page (has data-status)
            if (dataStatus !== null) {
              if (dataStatus === 'all' || rowStatus === dataStatus) {
                row.style.display = '';
              } else {
                row.style.display = 'none';
              }
            }
            // For jobdesk page (text-based)
            else {
              if (filterText.includes('all') || filterText.includes('semua')) {
                row.style.display = '';
              } else if (filterText.includes('to do') && taskStatus === 'to do') {
                row.style.display = '';
              } else if (filterText.includes('in progress') && taskStatus === 'in progress') {
                row.style.display = '';
              } else if ((filterText.includes('completed') || filterText.includes('done')) && taskStatus === 'done') {
                row.style.display = '';
              } else if (!filterText.includes('all') && !filterText.includes('semua')) {
                row.style.display = 'none';
              }
            }
          });
        });
      });
    }

    // ========== MODALS ==========
    function showModal(title, content) {
      const existing = document.getElementById('modal-overlay');
      if (existing) existing.remove();
      
      const overlay = document.createElement('div');
      overlay.id = 'modal-overlay';
      overlay.innerHTML = \`
        <div class="modal">
          <div class="modal-header">
            <h3>\${title}</h3>
            <button class="modal-close" onclick="closeModal()">&times;</button>
          </div>
          <div class="modal-content">\${content}</div>
        </div>
      \`;
      document.body.appendChild(overlay);
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
      });
    }

    function closeModal() {
      const overlay = document.getElementById('modal-overlay');
      if (overlay) overlay.remove();
    }

    // ========== EDIT CANDIDATE ==========
    function editCandidate(id) {
      const row = document.querySelector(\`tr[data-id="\${id}"]\`);
      if (!row) return;
      
      const cells = row.querySelectorAll('td');
      const data = {
        nama: cells[1]?.textContent || '',
        noHp: cells[2]?.textContent || '',
        jabatan: cells[3]?.textContent || '',
        status: cells[4]?.querySelector('.task-status')?.textContent || '',
      };
      
      showModal('Edit Kandidat', \`
        <form id="edit-candidate-form" onsubmit="saveCandidate(event, '\${id}')">
          <div class="form-group">
            <label>Nama</label>
            <input type="text" name="nama" class="form-input" value="\${data.nama}" required>
          </div>
          <div class="form-group">
            <label>No HP</label>
            <input type="text" name="noHp" class="form-input" value="\${data.noHp}" required>
          </div>
          <div class="form-group">
            <label>Jabatan Dilamar</label>
            <input type="text" name="jabatan" class="form-input" value="\${data.jabatan}" required>
          </div>
          <div class="form-group">
            <label>Status</label>
            <select name="status" class="form-input">
              <option \${data.status === 'Screening' ? 'selected' : ''}>Screening</option>
              <option \${data.status === 'Interview' ? 'selected' : ''}>Interview</option>
              <option \${data.status === 'User Review' ? 'selected' : ''}>User Review</option>
              <option \${data.status === 'Offering' ? 'selected' : ''}>Offering</option>
              <option \${data.status === 'Onboarding' ? 'selected' : ''}>Onboarding</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
            <button type="submit" class="btn btn-primary">Simpan</button>
          </div>
        </form>
      \`);
    }

    function saveCandidate(e, id) {
      e.preventDefault();
      const form = e.target;
      const row = document.querySelector(\`tr[data-id="\${id}"]\`);
      if (!row) return;
      
      const cells = row.querySelectorAll('td');
      cells[1].textContent = form.nama.value;
      cells[2].textContent = form.noHp.value;
      cells[3].textContent = form.jabatan.value;
      
      const statusEl = cells[4].querySelector('.task-status');
      const statusMap = {
        'Screening': 'todo',
        'Interview': 'in-progress',
        'User Review': 'in-progress',
        'Offering': 'in-progress',
        'Onboarding': 'done'
      };
      statusEl.className = 'task-status ' + (statusMap[form.status.value] || 'todo');
      statusEl.textContent = form.status.value;
      
      closeModal();
      alert('Data kandidat berhasil diupdate!');
    }

    // ========== ADD CANDIDATE ==========
    function showAddCandidateModal() {
      showModal('Tambah Kandidat Baru', \`
        <form id="add-candidate-form" onsubmit="addCandidate(event)">
          <div class="form-row">
            <div class="form-group">
              <label>Nama *</label>
              <input type="text" name="nama" class="form-input" required>
            </div>
            <div class="form-group">
              <label>No HP *</label>
              <input type="text" name="noHp" class="form-input" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>No KTP</label>
              <input type="text" name="noKtp" class="form-input">
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" name="email" class="form-input">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Jabatan Dilamar *</label>
              <input type="text" name="jabatan" class="form-input" required>
            </div>
            <div class="form-group">
              <label>Dept</label>
              <input type="text" name="dept" class="form-input">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Rec</label>
              <select name="rec" class="form-input">
                <option value="">Pilih...</option>
                <option value="HO">HO</option>
                <option value="Site">Site</option>
              </select>
            </div>
            <div class="form-group">
              <label>Site Penempatan</label>
              <select name="site" class="form-input">
                <option value="">Pilih...</option>
                <option value="HO">HO</option>
                <option value="HSM">HSM</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Lokasi Rekrutmen</label>
              <select name="lokasi" class="form-input">
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </div>
            <div class="form-group">
              <label>Sumber Berkas</label>
              <input type="text" name="sumber" class="form-input">
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
            <button type="submit" class="btn btn-primary">Tambah Kandidat</button>
          </div>
        </form>
      \`);
    }

    function addCandidate(e) {
      e.preventDefault();
      const form = e.target;
      const tbody = document.querySelector('.data-table tbody');
      if (!tbody) return;
      
      const id = Date.now();
      const row = document.createElement('tr');
      row.setAttribute('data-id', id);
      row.innerHTML = \`
        <td>\${tbody.children.length + 1}</td>
        <td>\${form.nama.value}</td>
        <td>\${form.noHp.value}</td>
        <td>\${form.jabatan.value}</td>
        <td><span class="task-status todo">Screening</span></td>
        <td>\${new Date().toLocaleDateString('id-ID')}</td>
        <td>
          <button class="btn-icon" onclick="editCandidate('\${id}')" title="Edit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
        </td>
      \`;
      tbody.appendChild(row);
      closeModal();
      alert('Kandidat berhasil ditambahkan!');
    }

    // ========== ADD TASK ==========
    function showAddTaskModal() {
      showModal('Tambah Task Baru', \`
        <form id="add-task-form" onsubmit="addTask(event)">
          <div class="form-group">
            <label>Judul Task *</label>
            <input type="text" name="title" class="form-input" required>
          </div>
          <div class="form-group">
            <label>Assignee</label>
            <input type="text" name="assignee" class="form-input" placeholder="Nama - Tim">
          </div>
          <div class="form-group">
            <label>Status</label>
            <select name="status" class="form-input">
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
            <button type="submit" class="btn btn-primary">Tambah Task</button>
          </div>
        </form>
      \`);
    }

    function addTask(e) {
      e.preventDefault();
      const form = e.target;
      const tbody = document.querySelector('.task-table tbody');
      if (!tbody) return;
      
      const statusLabels = { 'todo': 'To Do', 'in-progress': 'In Progress', 'done': 'Done' };
      const isCompleted = form.status.value === 'done';
      
      const row = document.createElement('tr');
      row.className = isCompleted ? 'completed' : '';
      row.innerHTML = \`
        <td><div class="task-checkbox \${isCompleted ? 'checked' : ''}"></div></td>
        <td class="task-title">\${form.title.value}</td>
        <td>\${form.assignee.value}</td>
        <td><span class="task-status \${form.status.value}">\${statusLabels[form.status.value]}</span></td>
      \`;
      tbody.appendChild(row);
      
      // Re-init checkbox
      const cb = row.querySelector('.task-checkbox');
      cb.style.cursor = 'pointer';
      cb.addEventListener('click', function() {
        const isChecked = this.classList.toggle('checked');
        row.classList.toggle('completed', isChecked);
        const statusEl = row.querySelector('.task-status');
        statusEl.className = 'task-status ' + (isChecked ? 'done' : 'in-progress');
        statusEl.textContent = isChecked ? 'Done' : 'In Progress';
        updateProgressStats();
      });
      
      closeModal();
      updateProgressStats();
    }

    // ========== LOGIN ==========
    function sendOTP(e) {
      e.preventDefault();
      const phone = document.getElementById('phone-input').value;
      if (!phone) return alert('Masukkan nomor WhatsApp');
      
      // Simulate OTP send
      document.getElementById('login-step-1').style.display = 'none';
      document.getElementById('login-step-2').style.display = 'block';
      document.getElementById('otp-phone').textContent = phone;
      alert('OTP telah dikirim ke WhatsApp ' + phone);
    }

    function verifyOTP(e) {
      e.preventDefault();
      const otp = document.getElementById('otp-input').value;
      if (otp === '123456') { // Demo OTP
        window.location.href = '/';
      } else {
        alert('OTP salah! (Demo: gunakan 123456)');
      }
    }

    // ========== IMPORT/EXPORT ==========
    function showImportModal() {
      showModal('Import Data', \`
        <form>
          <div class="form-group">
            <label>Pilih File (CSV/Excel)</label>
            <input type="file" class="form-input" accept=".csv,.xlsx,.xls">
          </div>
          <p style="font-size: 13px; color: #6B7280; margin-bottom: 16px;">
            Format: Nama, No HP, Jabatan Dilamar, Status
          </p>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
            <button type="button" class="btn btn-primary" onclick="closeModal(); alert('Data berhasil diimport!')">Import</button>
          </div>
        </form>
      \`);
    }

    function exportData() {
      const rows = document.querySelectorAll('.data-table tbody tr');
      let csv = 'No,Nama,No HP,Jabatan,Status,Tanggal\\n';
      rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const data = Array.from(cells).slice(0, 6).map(c => '"' + (c.textContent || '').trim() + '"');
        csv += data.join(',') + '\\n';
      });
      
      const blob = new Blob([csv], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'recruitment_data.csv';
      a.click();
    }

    // ========== ADD USER (Admin) ==========
    function showAddUserModal() {
      showModal('Daftarkan No HP Baru', \`
        <form id="add-user-form" onsubmit="addUser(event)">
          <div class="form-group">
            <label>No HP (WhatsApp) *</label>
            <input type="text" name="noHp" class="form-input" required placeholder="08xxxxxxxxxx">
          </div>
          <div class="form-group">
            <label>Nama</label>
            <input type="text" name="nama" class="form-input" placeholder="Nama lengkap">
          </div>
          <div class="form-group">
            <label>Role *</label>
            <select name="role" class="form-input" required>
              <option value="Staff">Staff</option>
              <option value="Manager">Manager</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          <p style="font-size: 13px; color: #6B7280; margin-bottom: 16px;">
            Nomor HP yang didaftarkan akan bisa login dan menerima OTP.
          </p>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
            <button type="submit" class="btn btn-primary">Daftarkan</button>
          </div>
        </form>
      \`);
    }

    function addUser(e) {
      e.preventDefault();
      const form = e.target;
      const noHp = form.noHp.value;
      const nama = form.nama.value;
      const role = form.role.value;
      
      closeModal();
      alert('No HP ' + noHp + ' berhasil didaftarkan sebagai ' + role + '!\\n\\nUser ini sekarang bisa login dengan OTP.');
    }

    // ========== SAVE DETAIL FORM ==========
    function saveDetailForm() {
      const inputs = document.querySelectorAll('.detail-card input, .detail-card select, .detail-card textarea');
      const data = {};
      inputs.forEach(input => {
        data[input.name] = input.value;
      });
      console.log('Saving candidate data:', data);
      alert('Data kandidat berhasil disimpan!');
      // In production: send to API
    }

    // ========== MARK KELUAR (MP Existing) ==========
    function markKeluar(id) {
      const today = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
      if (confirm('Apakah karyawan ini akan ditandai sebagai KELUAR pada ' + today + '?')) {
        alert('Karyawan ID ' + id + ' berhasil ditandai keluar.');
        // In production: send to API
        location.reload();
      }
    }

    // ========== JADIKAN MP EXISTING ==========
    function jadikanMPExisting(id, nama) {
      const today = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
      if (confirm('Jadikan ' + nama + ' sebagai MP Existing?\\n\\nTanggal bergabung: ' + today)) {
        alert(nama + ' berhasil ditambahkan ke MP Existing!');
        // In production: update candidate status and create MP Existing record
        window.location.href = '/mp-existing';
      }
    }

    // ========== INIT ==========
    document.addEventListener('DOMContentLoaded', function() {
      initSearch();
      initTaskCheckbox();
      initTabs();
    });
  `,
    }}
  />
);

// ==================== MODAL STYLES ====================

const ModalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
    #modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.2s ease;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .modal {
      background: #FFFFFF;
      border-radius: 16px;
      width: 100%;
      max-width: 560px;
      max-height: 90vh;
      overflow-y: auto;
      border: 1px solid #E5E7EB;
      box-shadow: 0 20px 60px rgba(0,0,0,0.15);
      animation: slideUp 0.2s ease;
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 24px;
      border-bottom: 1px solid #E5E7EB;
      position: sticky;
      top: 0;
      background: #FFFFFF;
    }
    .modal-header h3 {
      margin: 0;
      font-size: 18px;
      color: #1F2937;
    }
    .modal-close {
      background: none;
      border: none;
      color: #9CA3AF;
      font-size: 24px;
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }
    .modal-close:hover {
      color: #EB4B26;
    }
    .modal-content {
      padding: 24px;
    }
    .form-group {
      margin-bottom: 16px;
      flex: 1;
    }
    .form-row {
      display: flex;
      gap: 16px;
    }
    .form-group label {
      display: block;
      font-size: 14px;
      color: #6B7280;
      margin-bottom: 6px;
      font-weight: 500;
    }
    .form-input {
      width: 100%;
      padding: 10px 14px;
      background: #F9FAFB;
      border: 1px solid #E5E7EB;
      border-radius: 8px;
      color: #1F2937;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 14px;
    }
    .form-input:focus {
      outline: none;
      border-color: #EB4B26;
      box-shadow: 0 0 0 3px rgba(235, 75, 38, 0.1);
    }
    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid #E5E7EB;
    }
    .btn-icon {
      background: none;
      border: none;
      padding: 6px;
      cursor: pointer;
      color: #6B7280;
      border-radius: 6px;
    }
    .btn-icon:hover {
      background: #F3F4F6;
      color: #EB4B26;
    }
  `,
    }}
  />
);

// ==================== COMPONENTS ====================

const Sidebar = ({ activePage = "dashboard" }: { activePage?: string }) => (
  <aside class="sidebar">
    <div class="logo">
      <div class="logo-icon">HR</div>
      <div class="logo-text">
        Mining<span>HR</span>
      </div>
    </div>

    <nav class="nav-menu">
      <a
        href="/"
        class={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
      >
        <DashboardIcon />
        <span>Dashboard</span>
      </a>
      
      {/* Recruitment Section */}
      <div class="nav-section">
        <span class="nav-section-title">RECRUITMENT</span>
      </div>
      <a
        href="/recruitment"
        class={`nav-item ${activePage === "recruitment" ? "active" : ""}`}
      >
        <PipelineIcon />
        <span>Pipeline</span>
      </a>
      <a
        href="/candidates"
        class={`nav-item ${activePage === "candidates" ? "active" : ""}`}
      >
        <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
        </svg>
        <span>Semua Kandidat</span>
      </a>
      
      {/* Management Section */}
      <div class="nav-section">
        <span class="nav-section-title">MANAGEMENT</span>
      </div>
      <a
        href="/mp-existing"
        class={`nav-item ${activePage === "mp-existing" ? "active" : ""}`}
      >
        <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 00-4-4"/>
          <circle cx="19" cy="7" r="4"/>
        </svg>
        <span>MP Existing</span>
      </a>
      <a
        href="/jobdesk"
        class={`nav-item ${activePage === "jobdesk" ? "active" : ""}`}
      >
        <TaskIcon />
        <span>Jobdesk</span>
      </a>
      <a
        href="/team"
        class={`nav-item ${activePage === "team" ? "active" : ""}`}
      >
        <UsersIcon />
        <span>Team</span>
      </a>

      <div style="margin-top: auto;">
        {/* Admin Section */}
        <div class="nav-section">
          <span class="nav-section-title">ADMIN</span>
        </div>
        <a
          href="/admin/users"
          class={`nav-item ${activePage === "admin-users" ? "active" : ""}`}
        >
          <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 15a3 3 0 100-6 3 3 0 000 6z"/>
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
          </svg>
          <span>Kelola User</span>
        </a>
        <a
          href="/settings"
          class={`nav-item ${activePage === "settings" ? "active" : ""}`}
        >
          <SettingsIcon />
          <span>Settings</span>
        </a>
        <a href="/login" class="nav-item">
          <svg
            class="nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
            <polyline points="16,17 21,12 16,7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Logout</span>
        </a>
      </div>
    </nav>
  </aside>
);

const StatCard = ({
  value,
  label,
  change,
  isPositive = true,
}: {
  value: string;
  label: string;
  change?: string;
  isPositive?: boolean;
}) => (
  <div class="stat-card">
    <div class="stat-value">{value}</div>
    <div class="stat-label">{label}</div>
    {change && (
      <div class={`stat-change ${isPositive ? "positive" : "negative"}`}>
        <ArrowUpIcon />
        {change}
      </div>
    )}
  </div>
);

// ==================== SAMPLE DATA ====================

const sampleCandidates = [
  {
    id: 1,
    nama: "Ahmad Rizki",
    noHp: "081234567890",
    jabatan: "Mining Engineer",
    status: "Screening",
    tgl: "05 Dec 2024",
  },
  {
    id: 2,
    nama: "Dewi Lestari",
    noHp: "081234567891",
    jabatan: "Safety Officer",
    status: "Interview",
    tgl: "04 Dec 2024",
  },
  {
    id: 3,
    nama: "Budi Santoso",
    noHp: "081234567892",
    jabatan: "Site Supervisor",
    status: "User Review",
    tgl: "03 Dec 2024",
  },
  {
    id: 4,
    nama: "Siti Rahma",
    noHp: "081234567893",
    jabatan: "HR Admin",
    status: "Offering",
    tgl: "02 Dec 2024",
  },
  {
    id: 5,
    nama: "Rudi Hartono",
    noHp: "081234567894",
    jabatan: "Geologist",
    status: "Onboarding",
    tgl: "01 Dec 2024",
  },
];

const sampleTasks = [
  {
    title: "Review candidates for Mining Engineer",
    assignee: "Sari - HR Team",
    status: "in-progress" as const,
  },
  {
    title: "Schedule interview with site supervisor",
    assignee: "Andi - Recruitment",
    status: "todo" as const,
  },
  {
    title: "Prepare onboarding docs for new hire",
    assignee: "Maya - Admin",
    status: "done" as const,
    completed: true,
  },
  {
    title: "Update job posting on portal",
    assignee: "Sari - HR Team",
    status: "in-progress" as const,
  },
];

// ==================== ROUTES ====================

/** Dashboard Page with Charts */
app.get("/", (c) => {
  return c.render(
    <div class="app-container">
      <Sidebar activePage="dashboard" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        {/* Hero */}
        <section class="hero">
          <div class="hero-content">
            <div class="hero-badge">
              <span style="width:8px;height:8px;background:#EB4B26;border-radius:50%;"></span>
              HR Command Center
            </div>
            <h1 class="hero-title">
              Mining Co. <span>HR Operations</span>
            </h1>
            <p class="hero-subtitle">
              Real-time recruitment pipeline dan monitoring task harian untuk
              tim HR.
            </p>
          </div>
        </section>

        {/* Stats Grid */}
        <div class="stats-grid">
          <StatCard
            value="24"
            label="Active Candidates"
            change="+12% this week"
          />
          <StatCard value="8" label="Interviews Scheduled" change="+3 new" />
          <StatCard
            value="92%"
            label="Tasks Completed"
            change="+5% vs last week"
          />
          <StatCard
            value="6"
            label="Positions Open"
            change="2 urgent"
            isPositive={false}
          />
        </div>

        {/* Charts Section */}
        <div class="charts-grid">
          {/* Bar Chart - Recruitment by Status */}
          <div class="chart-card">
            <h3 class="chart-title">Recruitment Pipeline</h3>
            <div class="bar-chart">
              <div class="bar-item">
                <div class="bar-label">Screening</div>
                <div class="bar-track">
                  <div
                    class="bar-fill"
                    style="width: 80%; background: #EB4B26;"
                  ></div>
                </div>
                <div class="bar-value">12</div>
              </div>
              <div class="bar-item">
                <div class="bar-label">Interview</div>
                <div class="bar-track">
                  <div
                    class="bar-fill"
                    style="width: 53%; background: #FF977D;"
                  ></div>
                </div>
                <div class="bar-value">8</div>
              </div>
              <div class="bar-item">
                <div class="bar-label">User Review</div>
                <div class="bar-track">
                  <div
                    class="bar-fill"
                    style="width: 27%; background: #F59E0B;"
                  ></div>
                </div>
                <div class="bar-value">4</div>
              </div>
              <div class="bar-item">
                <div class="bar-label">Offering</div>
                <div class="bar-track">
                  <div
                    class="bar-fill"
                    style="width: 13%; background: #10B981;"
                  ></div>
                </div>
                <div class="bar-value">2</div>
              </div>
            </div>
          </div>

          {/* Donut Chart - Task Completion */}
          <div class="chart-card">
            <h3 class="chart-title">Task Completion</h3>
            <div class="donut-chart">
              <svg viewBox="0 0 100 100" class="donut-svg">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#E5E7EB"
                  stroke-width="12"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#EB4B26"
                  stroke-width="12"
                  stroke-dasharray="230 251"
                  stroke-linecap="round"
                  transform="rotate(-90 50 50)"
                />
                <text
                  x="50"
                  y="50"
                  text-anchor="middle"
                  dy="0.35em"
                  class="donut-text"
                >
                  92%
                </text>
              </svg>
              <div class="donut-legend">
                <div class="legend-item">
                  <span class="legend-dot" style="background: #EB4B26;"></span>
                  Completed (23)
                </div>
                <div class="legend-item">
                  <span class="legend-dot" style="background: #E5E7EB;"></span>
                  Remaining (2)
                </div>
              </div>
            </div>
          </div>

          {/* Compact Bar Chart - Weekly Trend */}
          <div class="chart-card">
            <h3 class="chart-title">Recruitment Trend Mingguan</h3>
            <div class="bar-chart">
              <div class="bar-item">
                <span class="bar-label">Week 1</span>
                <div class="bar-track">
                  <div class="bar-fill" style="width: 60%; background: var(--color-primary);"></div>
                </div>
                <span class="bar-value">12</span>
              </div>
              <div class="bar-item">
                <span class="bar-label">Week 2</span>
                <div class="bar-track">
                  <div class="bar-fill" style="width: 85%; background: var(--color-primary);"></div>
                </div>
                <span class="bar-value">17</span>
              </div>
              <div class="bar-item">
                <span class="bar-label">Week 3</span>
                <div class="bar-track">
                  <div class="bar-fill" style="width: 70%; background: var(--color-primary);"></div>
                </div>
                <span class="bar-value">14</span>
              </div>
              <div class="bar-item">
                <span class="bar-label">Week 4</span>
                <div class="bar-track">
                  <div class="bar-fill" style="width: 95%; background: var(--color-primary);"></div>
                </div>
                <span class="bar-value">19</span>
              </div>
            </div>
          </div>

          {/* Compact Bar Chart - Processing per Department */}
          <div class="chart-card">
            <h3 class="chart-title">Processing Per Departemen</h3>
            <div class="bar-chart">
              <div class="bar-item">
                <span class="bar-label">Operation</span>
                <div class="bar-track">
                  <div class="bar-fill" style="width: 80%; background: #10B981;"></div>
                </div>
                <span class="bar-value">16</span>
              </div>
              <div class="bar-item">
                <span class="bar-label">HSE</span>
                <div class="bar-track">
                  <div class="bar-fill" style="width: 45%; background: #F59E0B;"></div>
                </div>
                <span class="bar-value">9</span>
              </div>
              <div class="bar-item">
                <span class="bar-label">HRD</span>
                <div class="bar-track">
                  <div class="bar-fill" style="width: 30%; background: #6366F1;"></div>
                </div>
                <span class="bar-value">6</span>
              </div>
              <div class="bar-item">
                <span class="bar-label">Logistik</span>
                <div class="bar-track">
                  <div class="bar-fill" style="width: 55%; background: #EC4899;"></div>
                </div>
                <span class="bar-value">11</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div class="quick-links">
          <a href="/recruitment" class="quick-link-card">
            <PipelineIcon />
            <span>Lihat Recruitment</span>
          </a>
          <a href="/jobdesk" class="quick-link-card">
            <TaskIcon />
            <span>Lihat Jobdesk</span>
          </a>
          <a href="/team" class="quick-link-card">
            <UsersIcon />
            <span>Lihat Team</span>
          </a>
        </div>
      </main>
    </div>,
  );
});

/** Recruitment Page - Table View with Tabs */
app.get("/recruitment", (c) => {
  const statusClass: Record<string, string> = {
    Screening: "todo",
    Interview: "in-progress",
    "User Review": "in-progress",
    Offering: "in-progress",
    "Proses MCU": "in-progress",
    "Siap Join": "in-progress",
    "Pemberangkatan": "in-progress",
    "Proses SPK & SKG": "done",
  };
  
  // Sort by date (newest first) - sample data already ordered
  const sortedCandidates = [...sampleCandidates].sort((a, b) => {
    const dateA = new Date(a.tgl.replace(/(\d+) (\w+) (\d+)/, "$2 $1, $3"));
    const dateB = new Date(b.tgl.replace(/(\d+) (\w+) (\d+)/, "$2 $1, $3"));
    return dateB.getTime() - dateA.getTime();
  });

  return c.render(
    <div class="app-container">
      <Sidebar activePage="recruitment" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="page-header">
          <h1 class="page-title">Recruitment Pipeline</h1>
          <div style="display: flex; gap: 12px;">
            <button class="btn btn-secondary" onclick="showImportModal()">
              <ImportIcon />
              Import
            </button>
            <button class="btn btn-secondary" onclick="exportData()">
              <ExportIcon />
              Export
            </button>
            <button class="btn btn-primary" onclick="showAddCandidateModal()">
              <PlusIcon />
              Tambah Kandidat
            </button>
          </div>
        </div>

        {/* Status Tabs */}
        <div class="tabs" style="flex-wrap: wrap;">
          <div class="tab active" data-status="all">Semua ({sortedCandidates.length})</div>
          <div class="tab" data-status="Screening">Screening ({sortedCandidates.filter(c => c.status === "Screening").length})</div>
          <div class="tab" data-status="Interview">Interview ({sortedCandidates.filter(c => c.status === "Interview").length})</div>
          <div class="tab" data-status="User Review">User Review ({sortedCandidates.filter(c => c.status === "User Review").length})</div>
          <div class="tab" data-status="Offering">Offering ({sortedCandidates.filter(c => c.status === "Offering").length})</div>
          <div class="tab" data-status="Proses MCU">Proses MCU ({sortedCandidates.filter(c => c.status === "Proses MCU").length})</div>
          <div class="tab" data-status="Siap Join">Siap Join ({sortedCandidates.filter(c => c.status === "Siap Join").length})</div>
          <div class="tab" data-status="Pemberangkatan">Pemberangkatan ({sortedCandidates.filter(c => c.status === "Pemberangkatan").length})</div>
          <div class="tab" data-status="Proses SPK & SKG">Proses SPK & SKG ({sortedCandidates.filter(c => c.status === "Proses SPK & SKG").length})</div>
        </div>

        {/* Search */}
        <div class="search-container" style="margin-bottom: 20px;">
          <SearchIcon />
          <input
            type="text"
            class="search-input"
            placeholder="Cari kandidat..."
          />
        </div>

        {/* Table */}
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 50px;">No</th>
                <th>Nama</th>
                <th>No HP</th>
                <th>Jabatan Dilamar</th>
                <th style="width: 120px;">Status</th>
                <th style="width: 100px;">Tanggal ↓</th>
                <th style="width: 60px;">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {sortedCandidates.map((c, i) => (
                <tr data-id={c.id} data-status={c.status}>
                  <td>{i + 1}</td>
                  <td>{c.nama}</td>
                  <td>{c.noHp}</td>
                  <td>{c.jabatan}</td>
                  <td>
                    <span class={`task-status ${statusClass[c.status]}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>{c.tgl}</td>
                  <td style="display: flex; gap: 4px;">
                    {c.status === "Proses SPK & SKG" && (
                      <button
                        class="btn-icon"
                        onclick={`jadikanMPExisting(${c.id}, '${c.nama}')`}
                        title="Jadikan MP Existing"
                        style="color: #10B981;"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                          <circle cx="12" cy="7" r="4"/>
                          <path d="M16 11l2 2 4-4"/>
                        </svg>
                      </button>
                    )}
                    <a href={`/candidates/${c.id}`} class="btn-icon" title="Lihat Detail">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>,
  );
});

/** Jobdesk Page - Table View with Progress Summary on Top */
app.get("/jobdesk", (c) => {
  const todoCount = sampleTasks.filter((t) => t.status === "todo").length;
  const inProgressCount = sampleTasks.filter((t) => t.status === "in-progress").length;
  const completedCount = sampleTasks.filter((t) => t.status === "done" || t.completed).length;
  const totalCount = sampleTasks.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  return c.render(
    <div class="app-container">
      <Sidebar activePage="jobdesk" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="section-header" style="margin-bottom: 24px;">
          <h1 class="section-title" style="font-size: 28px;">
            Daily Jobdesk
          </h1>
          <div style="display: flex; gap: 12px;">
            <button class="btn btn-secondary" onclick="exportData()">
              <ExportIcon />
              Export
            </button>
            <button class="btn btn-primary" onclick="showAddTaskModal()">
              <PlusIcon />
              Tambah Task
            </button>
          </div>
        </div>

        {/* Progress Summary - Di Atas */}
        <div class="progress-summary-card">
          <div class="progress-stats">
            <div class="progress-stat">
              <div class="stat-value">{totalCount}</div>
              <div class="stat-label">Total Tasks</div>
            </div>
            <div class="progress-stat">
              <div class="stat-value" style="color: #6B7280;">{todoCount}</div>
              <div class="stat-label">Belum Dikerjakan</div>
            </div>
            <div class="progress-stat">
              <div class="stat-value" style="color: #D97706;">{inProgressCount}</div>
              <div class="stat-label">Sedang Dikerjakan</div>
            </div>
            <div class="progress-stat">
              <div class="stat-value" style="color: #059669;">{completedCount}</div>
              <div class="stat-label">Selesai</div>
            </div>
            <div class="progress-stat">
              <div class="stat-value">{percentage}%</div>
              <div class="stat-label">Completion Rate</div>
            </div>
          </div>
          <div class="progress-bar-container">
            <div class="progress-header">
              <span class="progress-label">Daily Progress</span>
              <span class="progress-value">{percentage}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style={`width: ${percentage}%;`}></div>
            </div>
          </div>
        </div>

        {/* Tabs with data-status */}
        <div class="tabs">
          <div class="tab active" data-status="all">Semua ({totalCount})</div>
          <div class="tab" data-status="todo">Belum Dikerjakan ({todoCount})</div>
          <div class="tab" data-status="in-progress">Sedang Dikerjakan ({inProgressCount})</div>
          <div class="tab" data-status="done">Selesai ({completedCount})</div>
        </div>

        {/* Search */}
        <div class="search-container" style="margin-bottom: 20px;">
          <SearchIcon />
          <input type="text" class="search-input" placeholder="Cari task..." />
        </div>

        {/* Task Table */}
        <div class="table-container">
          <table class="data-table task-table">
            <thead>
              <tr>
                <th style="width: 50px;">No</th>
                <th>Task</th>
                <th style="width: 180px;">Assignee</th>
                <th style="width: 160px;">Status</th>
              </tr>
            </thead>
            <tbody>
              {sampleTasks.map((task, idx) => (
                <tr data-status={task.status === "done" || task.completed ? "done" : task.status}>
                  <td>{idx + 1}</td>
                  <td class="task-title">{task.title}</td>
                  <td>{task.assignee}</td>
                  <td>
                    <select class={`status-select ${task.status}`} onchange="updateTaskStatus(this)">
                      <option value="todo" selected={task.status === "todo"}>Belum Dikerjakan</option>
                      <option value="in-progress" selected={task.status === "in-progress"}>Sedang Dikerjakan</option>
                      <option value="done" selected={task.status === "done" || task.completed}>Selesai</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>,
  );
});

/** Team Page */
app.get("/team", (c) => {
  const teamMembers = [
    { name: "Sari Wulandari", role: "HR Manager", tasks: 8, completed: 6 },
    {
      name: "Andi Pratama",
      role: "Recruitment Specialist",
      tasks: 12,
      completed: 10,
    },
    { name: "Maya Putri", role: "HR Admin", tasks: 5, completed: 5 },
    {
      name: "Dian Saputra",
      role: "Training Coordinator",
      tasks: 6,
      completed: 4,
    },
  ];

  return c.render(
    <div class="app-container">
      <Sidebar activePage="team" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="section-header" style="margin-bottom: 24px;">
          <h1 class="section-title" style="font-size: 28px;">
            HR Team
          </h1>
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Team Member</th>
                <th>Role</th>
                <th style="width: 100px;">Tasks</th>
                <th style="width: 100px;">Completed</th>
                <th style="width: 200px;">Progress</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr>
                  <td>
                    <div style="display: flex; align-items: center; gap: 12px;">
                      <div class="avatar">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      {member.name}
                    </div>
                  </td>
                  <td>{member.role}</td>
                  <td>{member.tasks}</td>
                  <td>{member.completed}</td>
                  <td>
                    <div style="display: flex; align-items: center; gap: 12px;">
                      <div class="progress-bar" style="flex: 1;">
                        <div
                          class="progress-fill"
                          style={`width: ${(member.completed / member.tasks) * 100}%;`}
                        ></div>
                      </div>
                      <span style="color: #EB4B26; font-weight: 600; min-width: 45px;">
                        {Math.round((member.completed / member.tasks) * 100)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>,
  );
});

/** Settings Page */
app.get("/settings", (c) => {
  return c.render(
    <div class="app-container">
      <Sidebar activePage="settings" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="section-header" style="margin-bottom: 24px;">
          <h1 class="section-title" style="font-size: 28px;">
            Settings
          </h1>
        </div>

        <div style="display: grid; gap: 20px; max-width: 600px;">
          <div class="stat-card">
            <h3 style="margin-bottom: 16px; font-size: 16px; font-weight: 600;">
              Profile Settings
            </h3>
            <div class="form-group">
              <label style="display: block; font-size: 14px; color: #6B7280; margin-bottom: 6px;">
                Company Name
              </label>
              <input
                type="text"
                value="Mining Co."
                style="width: 100%; padding: 10px 14px; background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; color: #1F2937;"
              />
            </div>
            <div class="form-group" style="margin-top: 12px;">
              <label style="display: block; font-size: 14px; color: #6B7280; margin-bottom: 6px;">
                Admin Email
              </label>
              <input
                type="email"
                value="hr@miningco.com"
                style="width: 100%; padding: 10px 14px; background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; color: #1F2937;"
              />
            </div>
          </div>

          <div class="stat-card">
            <h3 style="margin-bottom: 16px; font-size: 16px; font-weight: 600;">
              Data Management
            </h3>
            <div style="display: flex; gap: 12px;">
              <button class="btn btn-secondary" style="flex: 1;">
                <ImportIcon />
                Import Data
              </button>
              <button class="btn btn-secondary" style="flex: 1;">
                <ExportIcon />
                Export Data
              </button>
            </div>
          </div>

          <button class="btn btn-primary" style="width: fit-content;">
            Save Settings
          </button>
        </div>
      </main>
    </div>,
  );
});

/** Login Page */
app.get("/login", (c) => {
  return c.render(
    <div class="login-container">
      <ModalStyles />
      <ClientScript />

      <div class="login-card">
        <div class="login-header">
          <div
            class="logo-icon"
            style="width: 56px; height: 56px; font-size: 20px;"
          >
            HR
          </div>
          <h1 style="font-size: 24px; margin-top: 16px;">
            Mining<span style="color: #EB4B26;">HR</span>
          </h1>
          <p style="color: #6B7280; margin-top: 8px;">Login dengan WhatsApp</p>
        </div>

        {/* Step 1: Phone Input */}
        <div id="login-step-1">
          <form onsubmit="sendOTP(event)">
            <div class="form-group">
              <label style="display: block; font-size: 14px; color: #6B7280; margin-bottom: 8px;">
                Nomor WhatsApp
              </label>
              <input
                type="tel"
                id="phone-input"
                class="form-input"
                placeholder="08xxxxxxxxxx"
                style="font-size: 16px; padding: 14px;"
                required
              />
            </div>
            <button
              type="submit"
              class="btn btn-primary"
              style="width: 100%; padding: 14px; font-size: 16px;"
            >
              Kirim OTP
            </button>
          </form>
        </div>

        {/* Step 2: OTP Input */}
        <div id="login-step-2" style="display: none;">
          <form onsubmit="verifyOTP(event)">
            <p style="text-align: center; color: #6B7280; margin-bottom: 20px;">
              Kode OTP telah dikirim ke
              <br />
              <strong id="otp-phone" style="color: #1F2937;"></strong>
            </p>
            <div class="form-group">
              <label style="display: block; font-size: 14px; color: #6B7280; margin-bottom: 8px;">
                Masukkan Kode OTP
              </label>
              <input
                type="text"
                id="otp-input"
                class="form-input"
                placeholder="123456"
                maxLength={6}
                style="font-size: 24px; text-align: center; letter-spacing: 8px; padding: 14px;"
                required
              />
            </div>
            <button
              type="submit"
              class="btn btn-primary"
              style="width: 100%; padding: 14px; font-size: 16px;"
            >
              Verifikasi
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              style="width: 100%; margin-top: 12px;"
              onclick="document.getElementById('login-step-1').style.display='block'; document.getElementById('login-step-2').style.display='none';"
            >
              Ganti Nomor
            </button>
          </form>
        </div>

        <p style="text-align: center; color: #9CA3AF; font-size: 13px; margin-top: 24px;">
          Demo: gunakan OTP <strong>123456</strong>
        </p>
      </div>
    </div>,
  );
});

/** Candidates Page - All candidates with full detail */
app.get("/candidates", (c) => {
  const allCandidates = [
    { id: 1, nama: "Ahmad Rizki", noHp: "081234567890", noKtp: "3271234567890001", email: "ahmad@email.com", jabatan: "Mining Engineer", dept: "Operation", rec: "HO", site: "HSM", lokasi: "Online", sumber: "JobStreet", status: "Screening", tgl: "05 Dec 2024" },
    { id: 2, nama: "Dewi Lestari", noHp: "081234567891", noKtp: "3271234567890002", email: "dewi@email.com", jabatan: "Safety Officer", dept: "HSE", rec: "Site", site: "HSM", lokasi: "Offline", sumber: "Referral", status: "Interview", tgl: "04 Dec 2024" },
    { id: 3, nama: "Budi Santoso", noHp: "081234567892", noKtp: "3271234567890003", email: "budi@email.com", jabatan: "Site Supervisor", dept: "Operation", rec: "HO", site: "HO", lokasi: "Online", sumber: "LinkedIn", status: "User Review", tgl: "03 Dec 2024" },
    { id: 4, nama: "Siti Rahma", noHp: "081234567893", noKtp: "3271234567890004", email: "siti@email.com", jabatan: "HR Admin", dept: "HRD", rec: "HO", site: "HO", lokasi: "Offline", sumber: "Walk-in", status: "Offering", tgl: "02 Dec 2024" },
    { id: 5, nama: "Rudi Hartono", noHp: "081234567894", noKtp: "3271234567890005", email: "rudi@email.com", jabatan: "Geologist", dept: "Geology", rec: "Site", site: "HSM", lokasi: "Online", sumber: "Indeed", status: "Onboarding", tgl: "01 Dec 2024" },
  ];

  return c.render(
    <div class="app-container">
      <Sidebar activePage="candidates" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="page-header">
          <h1 class="page-title">Semua Kandidat</h1>
          <div style="display: flex; gap: 12px;">
            <button class="btn btn-secondary" onclick="showImportModal()">
              <ImportIcon /> Import
            </button>
            <button class="btn btn-secondary" onclick="exportData()">
              <ExportIcon /> Export
            </button>
            <button class="btn btn-primary" onclick="showAddCandidateModal()">
              <PlusIcon /> Tambah Kandidat
            </button>
          </div>
        </div>

        <div class="search-container" style="margin-bottom: 24px;">
          <SearchIcon />
          <input type="text" class="search-input" placeholder="Cari kandidat..." />
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>No HP</th>
                <th>No KTP</th>
                <th>Email</th>
                <th>Jabatan</th>
                <th>Dept</th>
                <th>Rec</th>
                <th>Site</th>
                <th>Lokasi</th>
                <th>Sumber</th>
                <th>Status</th>
                <th>Tanggal</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {allCandidates.map((c, i) => {
                const statusClass = c.status === "Screening" ? "todo" : c.status === "Onboarding" ? "done" : "in-progress";
                return (
                  <tr data-id={c.id}>
                    <td>{i + 1}</td>
                    <td>{c.nama}</td>
                    <td>{c.noHp}</td>
                    <td>{c.noKtp}</td>
                    <td>{c.email}</td>
                    <td>{c.jabatan}</td>
                    <td>{c.dept}</td>
                    <td>{c.rec}</td>
                    <td>{c.site}</td>
                    <td>{c.lokasi}</td>
                    <td>{c.sumber}</td>
                    <td><span class={`task-status ${statusClass}`}>{c.status}</span></td>
                    <td>{c.tgl}</td>
                    <td>
                      <a href={`/candidates/${c.id}`} class="btn-icon" title="Lihat Detail">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>,
  );
});

/** Candidate Detail Page - Full edit form */
app.get("/candidates/:id", (c) => {
  const id = c.req.param("id");
  
  // Sample data - in production this would come from database
  const candidateData: Record<string, any> = {
    "1": { id: 1, nama: "Ahmad Rizki", noHp: "081234567890", noKtp: "3271234567890001", email: "ahmad@email.com", pendidikan: "S1 Teknik Pertambangan", suku: "Jawa", jabatan: "Mining Engineer", jabatanAsli: "Mining Engineer", dept: "Operation", gol: "III", rec: "HO", site: "HSM", lokasi: "Online", sumber: "JobStreet", versatility: "Spesialis", penerimaBerkas: "Sari", tglFlkDiterima: "01 Dec 2024", tglUserInterview: "03 Dec 2024", picUserInterview: "Pak Budi", hasilUserInterview: "Lulus", tglHrInterview: "04 Dec 2024", picHrInterview: "Ibu Maya", hasilHrInterview: "Lulus", hasilAkhirInterview: "Recommended", picOffering: "Sari", tglOffering: "05 Dec 2024", hasilOffering: "Accepted", pohc: "Completed", status: "Screening", catatan: "Kandidat bagus, pengalaman 5 tahun", tgl: "05 Dec 2024" },
    "2": { id: 2, nama: "Dewi Lestari", noHp: "081234567891", noKtp: "3271234567890002", email: "dewi@email.com", pendidikan: "S1 K3", suku: "Sunda", jabatan: "Safety Officer", jabatanAsli: "Safety Officer", dept: "HSE", gol: "III", rec: "Site", site: "HSM", lokasi: "Offline", sumber: "Referral", versatility: "Versatile", penerimaBerkas: "Sari", tglFlkDiterima: "28 Nov 2024", tglUserInterview: "02 Dec 2024", picUserInterview: "Pak Andi", hasilUserInterview: "Lulus", tglHrInterview: "03 Dec 2024", picHrInterview: "Ibu Maya", hasilHrInterview: "Lulus", hasilAkhirInterview: "Recommended", picOffering: "", tglOffering: "", hasilOffering: "", pohc: "", status: "Interview", catatan: "", tgl: "04 Dec 2024" },
  };
  
  const candidate = candidateData[id] || { id, nama: "Kandidat tidak ditemukan" };

  return c.render(
    <div class="app-container">
      <Sidebar activePage="candidates" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="page-header">
          <div style="display: flex; align-items: center; gap: 16px;">
            <a href="/candidates" class="btn btn-secondary" style="padding: 8px 12px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </a>
            <h1 class="page-title">Detail Kandidat</h1>
          </div>
          <button class="btn btn-primary" onclick="saveDetailForm()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
              <polyline points="17,21 17,13 7,13 7,21"/>
              <polyline points="7,3 7,8 15,8"/>
            </svg>
            Simpan Perubahan
          </button>
        </div>

        <div class="detail-grid">
          {/* Biodata Section */}
          <div class="detail-card">
            <h3 class="detail-card-title">Biodata</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Nama Lengkap *</label>
                <input type="text" class="form-input" name="nama" value={candidate.nama} />
              </div>
              <div class="form-group">
                <label>No HP (WhatsApp) *</label>
                <input type="text" class="form-input" name="noHp" value={candidate.noHp} />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>No KTP</label>
                <input type="text" class="form-input" name="noKtp" value={candidate.noKtp} />
              </div>
              <div class="form-group">
                <label>Email</label>
                <input type="email" class="form-input" name="email" value={candidate.email} />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Pendidikan Terakhir</label>
                <input type="text" class="form-input" name="pendidikan" value={candidate.pendidikan} />
              </div>
              <div class="form-group">
                <label>Suku</label>
                <input type="text" class="form-input" name="suku" value={candidate.suku} />
              </div>
            </div>
          </div>

          {/* Jabatan Section */}
          <div class="detail-card">
            <h3 class="detail-card-title">Info Jabatan</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Jabatan Dilamar *</label>
                <input type="text" class="form-input" name="jabatan" value={candidate.jabatan} />
              </div>
              <div class="form-group">
                <label>Jabatan Asli</label>
                <input type="text" class="form-input" name="jabatanAsli" value={candidate.jabatanAsli} />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Dept</label>
                <input type="text" class="form-input" name="dept" value={candidate.dept} />
              </div>
              <div class="form-group">
                <label>Golongan</label>
                <input type="text" class="form-input" name="gol" value={candidate.gol} />
              </div>
            </div>
          </div>

          {/* Rekrutmen Section */}
          <div class="detail-card">
            <h3 class="detail-card-title">Info Rekrutmen</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Rec</label>
                <select class="form-input" name="rec">
                  <option value="HO" selected={candidate.rec === "HO"}>HO</option>
                  <option value="Site" selected={candidate.rec === "Site"}>Site</option>
                </select>
              </div>
              <div class="form-group">
                <label>Site Penempatan</label>
                <select class="form-input" name="site">
                  <option value="HO" selected={candidate.site === "HO"}>HO</option>
                  <option value="HSM" selected={candidate.site === "HSM"}>HSM</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Lokasi Rekrutmen</label>
                <select class="form-input" name="lokasi">
                  <option value="Online" selected={candidate.lokasi === "Online"}>Online</option>
                  <option value="Offline" selected={candidate.lokasi === "Offline"}>Offline</option>
                </select>
              </div>
              <div class="form-group">
                <label>Sumber Berkas</label>
                <input type="text" class="form-input" name="sumber" value={candidate.sumber} />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Versatility/Spesialis</label>
                <input type="text" class="form-input" name="versatility" value={candidate.versatility} />
              </div>
              <div class="form-group">
                <label>Penerima Berkas</label>
                <input type="text" class="form-input" name="penerimaBerkas" value={candidate.penerimaBerkas} />
              </div>
            </div>
          </div>

          {/* Interview Section */}
          <div class="detail-card">
            <h3 class="detail-card-title">Proses Interview</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Tgl FLK Diterima</label>
                <input type="date" class="form-input" name="tglFlkDiterima" value={candidate.tglFlkDiterima} />
              </div>
              <div class="form-group">
                <label>Tgl User Interview</label>
                <input type="date" class="form-input" name="tglUserInterview" value={candidate.tglUserInterview} />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>PIC User Interview</label>
                <input type="text" class="form-input" name="picUserInterview" value={candidate.picUserInterview} />
              </div>
              <div class="form-group">
                <label>Hasil User Interview</label>
                <select class="form-input" name="hasilUserInterview">
                  <option value="">-</option>
                  <option value="Lulus" selected={candidate.hasilUserInterview === "Lulus"}>Lulus</option>
                  <option value="Tidak Lulus" selected={candidate.hasilUserInterview === "Tidak Lulus"}>Tidak Lulus</option>
                  <option value="Pending" selected={candidate.hasilUserInterview === "Pending"}>Pending</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Tgl HR Interview</label>
                <input type="date" class="form-input" name="tglHrInterview" value={candidate.tglHrInterview} />
              </div>
              <div class="form-group">
                <label>PIC HR Interview</label>
                <input type="text" class="form-input" name="picHrInterview" value={candidate.picHrInterview} />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Hasil HR Interview</label>
                <select class="form-input" name="hasilHrInterview">
                  <option value="">-</option>
                  <option value="Lulus" selected={candidate.hasilHrInterview === "Lulus"}>Lulus</option>
                  <option value="Tidak Lulus" selected={candidate.hasilHrInterview === "Tidak Lulus"}>Tidak Lulus</option>
                  <option value="Pending" selected={candidate.hasilHrInterview === "Pending"}>Pending</option>
                </select>
              </div>
              <div class="form-group">
                <label>Hasil Akhir Interview</label>
                <select class="form-input" name="hasilAkhirInterview">
                  <option value="">-</option>
                  <option value="Recommended" selected={candidate.hasilAkhirInterview === "Recommended"}>Recommended</option>
                  <option value="Not Recommended" selected={candidate.hasilAkhirInterview === "Not Recommended"}>Not Recommended</option>
                  <option value="Hold" selected={candidate.hasilAkhirInterview === "Hold"}>Hold</option>
                </select>
              </div>
            </div>
          </div>

          {/* Offering Section */}
          <div class="detail-card">
            <h3 class="detail-card-title">Offering</h3>
            <div class="form-row">
              <div class="form-group">
                <label>PIC Offering</label>
                <input type="text" class="form-input" name="picOffering" value={candidate.picOffering} />
              </div>
              <div class="form-group">
                <label>Tgl Offering</label>
                <input type="date" class="form-input" name="tglOffering" value={candidate.tglOffering} />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Hasil Offering</label>
                <select class="form-input" name="hasilOffering">
                  <option value="">-</option>
                  <option value="Accepted" selected={candidate.hasilOffering === "Accepted"}>Accepted</option>
                  <option value="Rejected" selected={candidate.hasilOffering === "Rejected"}>Rejected</option>
                  <option value="Negotiating" selected={candidate.hasilOffering === "Negotiating"}>Negotiating</option>
                </select>
              </div>
              <div class="form-group">
                <label>POHC</label>
                <input type="text" class="form-input" name="pohc" value={candidate.pohc} />
              </div>
            </div>
          </div>

          {/* Status Section */}
          <div class="detail-card">
            <h3 class="detail-card-title">Status & Catatan</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Status</label>
                <select class="form-input" name="status">
                  <option value="Screening" selected={candidate.status === "Screening"}>Screening</option>
                  <option value="Interview" selected={candidate.status === "Interview"}>Interview</option>
                  <option value="User Review" selected={candidate.status === "User Review"}>User Review</option>
                  <option value="Offering" selected={candidate.status === "Offering"}>Offering</option>
                  <option value="Onboarding" selected={candidate.status === "Onboarding"}>Onboarding</option>
                </select>
              </div>
              <div class="form-group">
                <label>Tanggal Input</label>
                <input type="date" class="form-input" name="tgl" value={candidate.tgl} disabled />
              </div>
            </div>
            <div class="form-group">
              <label>Catatan Kandidat</label>
              <textarea class="form-input" name="catatan" rows={3} style="resize: vertical;">{candidate.catatan}</textarea>
            </div>
          </div>
        </div>
      </main>
    </div>,
  );
});

/** MP Existing Page - Employees who completed onboarding */
app.get("/mp-existing", (c) => {
  const existingEmployees = [
    { id: 101, nama: "Andi Wijaya", jabatan: "Mining Engineer", dept: "Operation", site: "HSM", joinDate: "15 Jan 2024", exitDate: null, status: "Aktif" },
    { id: 102, nama: "Rina Sari", jabatan: "HR Staff", dept: "HRD", site: "HO", joinDate: "20 Feb 2024", exitDate: null, status: "Aktif" },
    { id: 103, nama: "Doni Pratama", jabatan: "Driver", dept: "Logistik", site: "HSM", joinDate: "01 Mar 2024", exitDate: "30 Nov 2024", status: "Resign" },
    { id: 104, nama: "Mega Putri", jabatan: "Geologist", dept: "Geology", site: "HSM", joinDate: "10 Apr 2024", exitDate: null, status: "Aktif" },
  ];

  const mpSebelumnya = 150; // From previous year/period
  const masukTahunIni = existingEmployees.filter(e => e.joinDate.includes("2024")).length;
  const keluarTahunIni = existingEmployees.filter(e => e.exitDate && e.exitDate.includes("2024")).length;
  const totalExisting = existingEmployees.filter(e => !e.exitDate).length;
  const turnoverRate = ((keluarTahunIni / (mpSebelumnya + masukTahunIni)) * 100).toFixed(1);

  return c.render(
    <div class="app-container">
      <Sidebar activePage="mp-existing" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="page-header">
          <h1 class="page-title">MP Existing</h1>
          <div style="display: flex; gap: 12px;">
            <button class="btn btn-secondary" onclick="exportData()">
              <ExportIcon /> Export
            </button>
          </div>
        </div>

        {/* Summary Stats - 5 Cards */}
        <div class="stats-grid" style="grid-template-columns: repeat(5, 1fr); margin-bottom: 32px;">
          <StatCard value={String(mpSebelumnya)} label="Total MP Sebelumnya" />
          <StatCard value={String(masukTahunIni)} label="Masuk Tahun Ini" change="+12%" />
          <StatCard value={String(keluarTahunIni)} label="Keluar Tahun Ini" change="-3%" isPositive={false} />
          <StatCard value={String(totalExisting)} label="Total Existing" />
          <StatCard value={`${turnoverRate}%`} label="Turnover Rate" change="" isPositive={Number(turnoverRate) < 5} />
        </div>

        <div class="search-container" style="margin-bottom: 24px;">
          <SearchIcon />
          <input type="text" class="search-input" placeholder="Cari karyawan..." />
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>Jabatan</th>
                <th>Dept</th>
                <th>Site</th>
                <th>Tgl Bergabung</th>
                <th>Tgl Keluar</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {existingEmployees.map((e, i) => {
                const statusClass = e.status === "Aktif" ? "done" : "todo";
                return (
                  <tr>
                    <td>{i + 1}</td>
                    <td>{e.nama}</td>
                    <td>{e.jabatan}</td>
                    <td>{e.dept}</td>
                    <td>{e.site}</td>
                    <td>{e.joinDate}</td>
                    <td>{e.exitDate || "-"}</td>
                    <td><span class={`task-status ${statusClass}`}>{e.status}</span></td>
                    <td style="display: flex; gap: 8px;">
                      {!e.exitDate && (
                        <button class="btn-icon" onclick={`markKeluar(${e.id})`} title="Mark Keluar">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                            <polyline points="16,17 21,12 16,7"/>
                            <line x1="21" y1="12" x2="9" y2="12"/>
                          </svg>
                        </button>
                      )}
                      <a href={`/mp-existing/${e.id}`} class="btn-icon" title="Edit">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>,
  );
});

/** MP Existing Detail Page - Edit employee */
app.get("/mp-existing/:id", (c) => {
  const id = c.req.param("id");
  
  const employeeData: Record<string, any> = {
    "101": { id: 101, nama: "Andi Wijaya", noKtp: "3271234567890101", email: "andi@company.com", jabatan: "Mining Engineer", dept: "Operation", site: "HSM", joinDate: "2024-01-15", exitDate: null, status: "Aktif" },
    "102": { id: 102, nama: "Rina Sari", noKtp: "3271234567890102", email: "rina@company.com", jabatan: "HR Staff", dept: "HRD", site: "HO", joinDate: "2024-02-20", exitDate: null, status: "Aktif" },
    "103": { id: 103, nama: "Doni Pratama", noKtp: "3271234567890103", email: "doni@company.com", jabatan: "Driver", dept: "Logistik", site: "HSM", joinDate: "2024-03-01", exitDate: "2024-11-30", status: "Resign" },
    "104": { id: 104, nama: "Mega Putri", noKtp: "3271234567890104", email: "mega@company.com", jabatan: "Geologist", dept: "Geology", site: "HSM", joinDate: "2024-04-10", exitDate: null, status: "Aktif" },
  };
  
  const employee = employeeData[id] || { id, nama: "Karyawan tidak ditemukan" };

  return c.render(
    <div class="app-container">
      <Sidebar activePage="mp-existing" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="page-header">
          <div style="display: flex; align-items: center; gap: 16px;">
            <a href="/mp-existing" class="btn btn-secondary" style="padding: 8px 12px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </a>
            <h1 class="page-title">Detail Karyawan</h1>
          </div>
          <button class="btn btn-primary" onclick="saveDetailForm()">
            Simpan Perubahan
          </button>
        </div>

        <div class="detail-grid">
          <div class="detail-card">
            <h3 class="detail-card-title">Biodata</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Nama Lengkap *</label>
                <input type="text" class="form-input" name="nama" value={employee.nama} />
              </div>
              <div class="form-group">
                <label>No KTP</label>
                <input type="text" class="form-input" name="noKtp" value={employee.noKtp} />
              </div>
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" class="form-input" name="email" value={employee.email} />
            </div>
          </div>

          <div class="detail-card">
            <h3 class="detail-card-title">Info Jabatan</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Jabatan</label>
                <input type="text" class="form-input" name="jabatan" value={employee.jabatan} />
              </div>
              <div class="form-group">
                <label>Departemen</label>
                <input type="text" class="form-input" name="dept" value={employee.dept} />
              </div>
            </div>
            <div class="form-group">
              <label>Site</label>
              <select class="form-input" name="site">
                <option value="HO" selected={employee.site === "HO"}>HO</option>
                <option value="HSM" selected={employee.site === "HSM"}>HSM</option>
              </select>
            </div>
          </div>

          <div class="detail-card">
            <h3 class="detail-card-title">Status Kepegawaian</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Tanggal Bergabung</label>
                <input type="date" class="form-input" name="joinDate" value={employee.joinDate} />
              </div>
              <div class="form-group">
                <label>Tanggal Keluar</label>
                <input type="date" class="form-input" name="exitDate" value={employee.exitDate || ""} />
              </div>
            </div>
            <div class="form-group">
              <label>Status</label>
              <select class="form-input" name="status">
                <option value="Aktif" selected={employee.status === "Aktif"}>Aktif</option>
                <option value="Resign" selected={employee.status === "Resign"}>Resign</option>
                <option value="Kontrak Habis" selected={employee.status === "Kontrak Habis"}>Kontrak Habis</option>
              </select>
            </div>
          </div>
        </div>
      </main>
    </div>,
  );
});

/** Admin Users Page - Manage registered phone numbers */
app.get("/admin/users", (c) => {
  const registeredUsers = [
    { id: 1, noHp: "081234567890", nama: "Sari Wulandari", role: "Admin", isRegistered: true, lastLogin: "08 Dec 2024" },
    { id: 2, noHp: "081234567891", nama: "Andi Pratama", role: "Staff", isRegistered: true, lastLogin: "07 Dec 2024" },
    { id: 3, noHp: "081234567892", nama: "Maya Putri", role: "Staff", isRegistered: true, lastLogin: "06 Dec 2024" },
  ];

  return c.render(
    <div class="app-container">
      <Sidebar activePage="admin-users" />
      <ModalStyles />
      <ClientScript />

      <main class="main-content">
        <div class="page-header">
          <h1 class="page-title">Kelola User</h1>
          <button class="btn btn-primary" onclick="showAddUserModal()">
            <PlusIcon /> Daftarkan No HP Baru
          </button>
        </div>

        <div class="info-card" style="margin-bottom: 24px; padding: 16px; background: #FEF3C7; border-radius: 12px; border-left: 4px solid #F59E0B;">
          <p style="margin: 0; color: #92400E; font-size: 14px;">
            <strong>Info:</strong> Hanya nomor HP yang terdaftar di sini yang bisa login dan menerima OTP.
          </p>
        </div>

        <div class="search-container" style="margin-bottom: 24px;">
          <SearchIcon />
          <input type="text" class="search-input" placeholder="Cari user..." />
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>No HP</th>
                <th>Nama</th>
                <th>Role</th>
                <th>Status</th>
                <th>Login Terakhir</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {registeredUsers.map((u, i) => (
                <tr>
                  <td>{i + 1}</td>
                  <td>{u.noHp}</td>
                  <td>{u.nama}</td>
                  <td><span class={`role-badge ${u.role.toLowerCase()}`}>{u.role}</span></td>
                  <td><span class="task-status done">Terdaftar</span></td>
                  <td>{u.lastLogin}</td>
                  <td>
                    <button class="btn-icon" title="Edit">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </button>
                    <button class="btn-icon" title="Hapus" style="color: #EF4444;">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3,6 5,6 21,6"/>
                        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>,
  );
});

export default app;
