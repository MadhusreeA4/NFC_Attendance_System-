document.addEventListener('DOMContentLoaded', () => {
    // State
    let attendanceLog = [];
    const TOTAL_STUDENTS = 45;

    // DOM Elements
    const btnSimulate = document.getElementById('btnSimulate');
    const btnNfcApi = document.getElementById('btnNfcApi');
    const nfcReaderArea = document.getElementById('nfcReaderArea');
    const scanAlert = document.getElementById('scanAlert');
    const alertName = document.getElementById('alertName');
    const alertId = document.getElementById('alertId');
    const alertTime = document.getElementById('alertTime');
    const attendanceList = document.getElementById('attendanceList');
    const emptyState = document.getElementById('emptyState');
    const presentCountEl = document.getElementById('presentCount');
    const btnClearLog = document.getElementById('btnClearLog');

    // Check for Web NFC Support (Android Chrome primary target)
    if ('NDEFReader' in window) {
        btnNfcApi.style.display = 'inline-flex';
        btnNfcApi.addEventListener('click', async () => {
            try {
                const ndef = new NDEFReader();
                await ndef.scan();
                nfcReaderArea.classList.add('scanning');
                nfcReaderArea.querySelector('.reader-subtext').innerText = "Hold card near back of device...";
                
                ndef.addEventListener("readingerror", () => {
                    showError("Cannot read data from the NFC tag. Try another one?");
                });

                ndef.addEventListener("reading", ({ message, serialNumber }) => {
                    // For a real app, we'd parse the message. 
                    // Here we'll use the serial number to map to a mock student or just simulate.
                    handleSuccessfulScan(`NFC-${serialNumber.substring(0, 6)}`);
                });
            } catch (error) {
                showError("Error starting NFC: " + error.message);
            }
        });
    }

    // Simulation Data
    const mockStudents = [
        { name: "Alex Chen", id: "2024-101" },
        { name: "Sarah Jenkins", id: "2024-102" },
        { name: "Marcus Johnson", id: "2024-103" },
        { name: "Priya Patel", id: "2024-104" },
        { name: "Liam O'Connor", id: "2024-105" },
        { name: "Zhao Wei", id: "2024-106" },
        { name: "Emily Rodriguez", id: "2024-107" }
    ];

    // Event Listeners
    btnSimulate.addEventListener('click', simulateScan);
    nfcReaderArea.addEventListener('click', () => {
        if (!nfcReaderArea.classList.contains('scanning')) {
            simulateScan();
        }
    });

    btnClearLog.addEventListener('click', () => {
        if(confirm("Are you sure you want to clear the attendance log?")) {
            attendanceLog = [];
            updateDashboard();
        }
    });

    // Core Logic
    function simulateScan() {
        // Start animation
        nfcReaderArea.classList.add('scanning');
        btnSimulate.disabled = true;
        btnSimulate.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Scanning...';
        
        // Simulate network/NFC delay
        setTimeout(() => {
            // Pick a random student not already checked in
            const availableStudents = mockStudents.filter(s => !attendanceLog.some(log => log.id === s.id));
            
            if (availableStudents.length === 0) {
                showError("All students in mock data are already marked present.");
                resetScanner();
                return;
            }

            const student = availableStudents[Math.floor(Math.random() * availableStudents.length)];
            handleSuccessfulScan(student);
        }, 1500); // 1.5s simulated delay
    }

    function handleSuccessfulScan(studentData) {
        // Visual Success State
        nfcReaderArea.classList.remove('scanning');
        nfcReaderArea.classList.add('success');
        
        // Native beep if possible
        if (typeof navigator.vibrate === "function") {
            navigator.vibrate(100); // short vibrate on success
        }

        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        // Add to log
        const record = {
            name: studentData.name || "Unknown Tag",
            id: studentData.id || studentData,
            time: timeString,
            status: "Present"
        };
        
        attendanceLog.unshift(record); // Add to top
        
        // Show Alert Pop
        showAlert(record);
        
        // Update Table
        updateDashboard();

        // Reset Scanner UI after brief delay
        setTimeout(resetScanner, 2000);
    }

    function resetScanner() {
        nfcReaderArea.classList.remove('scanning', 'success');
        btnSimulate.disabled = false;
        btnSimulate.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Simulate Scan';
    }

    function showAlert(record) {
        alertName.innerText = record.name;
        alertId.innerHTML = `ID: ${record.id} &bull; <span class="time">${record.time}</span>`;
        
        scanAlert.classList.remove('hidden');
        // Small delay to allow display:block to apply before adding opacity class
        setTimeout(() => scanAlert.classList.add('show'), 10);

        // Hide after 4 seconds
        setTimeout(() => {
            scanAlert.classList.remove('show');
            setTimeout(() => scanAlert.classList.add('hidden'), 400); // Wait for transition
        }, 4000);
    }

    function updateDashboard() {
        // Update Counts
        presentCountEl.innerText = attendanceLog.length;

        // Render Table
        if (attendanceLog.length === 0) {
            attendanceList.innerHTML = `
                <tr id="emptyState">
                    <td colspan="4" class="text-center empty-message">
                        <i class="fa-regular fa-folder-open"></i> No scans yet. Waiting for attendance.
                    </td>
                </tr>`;
            return;
        }

        attendanceList.innerHTML = '';
        attendanceLog.forEach((record, index) => {
            const tr = document.createElement('tr');
            // Add animation class only to newly added items (first one in unshift logic)
            if (index === 0) tr.classList.add('new-row');
            
            tr.innerHTML = `
                <td>
                    <div style="display: flex; align-items: center; gap: 0.8rem;">
                        <div class="avatar" style="width: 30px; height: 30px; font-size: 0.7rem;">
                            ${record.name.substring(0,2).toUpperCase()}
                        </div>
                        ${record.name}
                    </div>
                </td>
                <td style="color: var(--text-muted);">${record.id}</td>
                <td style="font-family: monospace; font-size: 0.95rem;">${record.time}</td>
                <td><span class="status-badge-small">${record.status}</span></td>
            `;
            attendanceList.appendChild(tr);
        });
    }

    function showError(msg) {
        alert(msg); // Fallback error handling
    }
});
