// Tour Dashboard Application
class TourDashboard {
    constructor() {
        this.shows = this.loadShows();
        this.currentEditId = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderDashboard();
    }

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Add show button
        document.getElementById('add-show-btn').addEventListener('click', () => this.openModal());

        // Modal close
        document.getElementById('close-modal').addEventListener('click', () => this.closeModal());
        document.getElementById('cancel-btn').addEventListener('click', () => this.closeModal());

        // Form submit
        document.getElementById('show-form').addEventListener('submit', (e) => this.handleFormSubmit(e));

        // Status filter
        document.getElementById('status-filter').addEventListener('change', () => this.renderShowsList());

        // Close modal on outside click
        document.getElementById('show-modal').addEventListener('click', (e) => {
            if (e.target.id === 'show-modal') this.closeModal();
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-view`);
        });

        if (tabName === 'calendar') {
            this.renderCalendar();
        }
    }

    openModal(showId = null) {
        this.currentEditId = showId;
        const modal = document.getElementById('show-modal');
        const form = document.getElementById('show-form');
        const title = document.getElementById('modal-title');

        form.reset();

        if (showId) {
            title.textContent = 'Edit Show';
            const show = this.shows.find(s => s.id === showId);
            if (show) {
                Object.keys(show).forEach(key => {
                    const input = form.elements[key];
                    if (input) {
                        if (input.type === 'checkbox') {
                            input.checked = show[key];
                        } else {
                            input.value = show[key];
                        }
                    }
                });
            }
        } else {
            title.textContent = 'Add Show';
        }

        modal.classList.add('active');
    }

    closeModal() {
        document.getElementById('show-modal').classList.remove('active');
        this.currentEditId = null;
    }

    handleFormSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const show = {
            id: this.currentEditId || Date.now(),
            date: formData.get('date'),
            city: formData.get('city'),
            venue: formData.get('venue'),
            capacity: parseInt(formData.get('capacity')),
            ticketsSold: parseInt(formData.get('ticketsSold')),
            ticketPrice: parseFloat(formData.get('ticketPrice')),
            promotionalSpend: parseFloat(formData.get('promotionalSpend')),
            daysOnSale: parseInt(formData.get('daysOnSale')),
            venueEmail: formData.get('venueEmail'),
            venuePhone: formData.get('venuePhone'),
            venueAddress: formData.get('venueAddress'),
            promotionalNotes: formData.get('promotionalNotes'),
            // Content checklist
            venuePhoto: formData.get('venuePhoto') === 'on',
            marqueePhoto: formData.get('marqueePhoto') === 'on',
            setupVideo: formData.get('setupVideo') === 'on',
            localPromoPost: formData.get('localPromoPost') === 'on',
            crowdPhotos: formData.get('crowdPhotos') === 'on',
            performanceVideo: formData.get('performanceVideo') === 'on',
            setlistPhoto: formData.get('setlistPhoto') === 'on',
            fanTestimonials: formData.get('fanTestimonials') === 'on'
        };

        if (this.currentEditId) {
            const index = this.shows.findIndex(s => s.id === this.currentEditId);
            this.shows[index] = show;
        } else {
            this.shows.push(show);
        }

        this.saveShows();
        this.renderDashboard();
        this.closeModal();
    }

    deleteShow(showId) {
        if (confirm('Are you sure you want to delete this show?')) {
            this.shows = this.shows.filter(s => s.id !== showId);
            this.saveShows();
            this.renderDashboard();
        }
    }

    calculateStats(show) {
        const sellThrough = (show.ticketsSold / show.capacity) * 100;
        const revenue = show.ticketsSold * show.ticketPrice;
        const netRevenue = revenue - show.promotionalSpend;
        const roi = show.promotionalSpend > 0
            ? ((revenue - show.promotionalSpend) / show.promotionalSpend) * 100
            : 0;
        const salesVelocity = show.daysOnSale > 0
            ? show.ticketsSold / show.daysOnSale
            : 0;

        // Calculate days until show
        const showDate = new Date(show.date);
        const today = new Date();
        const daysUntil = Math.ceil((showDate - today) / (1000 * 60 * 60 * 24));
        const daysRemaining = Math.max(0, daysUntil);

        const predictedFinal = show.ticketsSold + (salesVelocity * daysRemaining);

        // Content completion
        const contentItems = [
            show.venuePhoto, show.marqueePhoto, show.setupVideo, show.localPromoPost,
            show.crowdPhotos, show.performanceVideo, show.setlistPhoto, show.fanTestimonials
        ];
        const contentComplete = contentItems.filter(Boolean).length;
        const contentTotal = contentItems.length;
        const contentProgress = (contentComplete / contentTotal) * 100;

        // Status classification
        let status;
        if (sellThrough < 5) status = 'critical';
        else if (sellThrough < 25) status = 'warning';
        else if (sellThrough < 50) status = 'moderate';
        else status = 'good';

        return {
            sellThrough,
            revenue,
            netRevenue,
            roi,
            salesVelocity,
            predictedFinal,
            daysUntil,
            daysRemaining,
            contentComplete,
            contentTotal,
            contentProgress,
            status
        };
    }

    renderDashboard() {
        this.updateStatsOverview();
        this.renderShowsList();
    }

    updateStatsOverview() {
        const stats = this.shows.reduce((acc, show) => {
            const showStats = this.calculateStats(show);
            acc.totalShows++;
            acc.totalTickets += show.ticketsSold;
            acc.totalRevenue += showStats.revenue;
            acc.totalPromoSpend += show.promotionalSpend;
            acc.totalSellThrough += showStats.sellThrough;
            return acc;
        }, {
            totalShows: 0,
            totalTickets: 0,
            totalRevenue: 0,
            totalPromoSpend: 0,
            totalSellThrough: 0
        });

        const avgSellThrough = stats.totalShows > 0
            ? stats.totalSellThrough / stats.totalShows
            : 0;
        const netRevenue = stats.totalRevenue - stats.totalPromoSpend;

        document.getElementById('total-shows').textContent = stats.totalShows;
        document.getElementById('total-tickets').textContent = stats.totalTickets.toLocaleString();
        document.getElementById('avg-sellthrough').textContent = `${avgSellThrough.toFixed(1)}%`;
        document.getElementById('total-revenue').textContent = `$${stats.totalRevenue.toLocaleString()}`;
        document.getElementById('total-promo-spend').textContent = `$${stats.totalPromoSpend.toLocaleString()}`;
        document.getElementById('net-revenue').textContent = `$${netRevenue.toLocaleString()}`;
    }

    renderShowsList() {
        const container = document.getElementById('shows-list');
        const filter = document.getElementById('status-filter').value;

        let filteredShows = this.shows;
        if (filter !== 'all') {
            filteredShows = this.shows.filter(show => {
                const stats = this.calculateStats(show);
                return stats.status === filter;
            });
        }

        // Sort by date
        filteredShows.sort((a, b) => new Date(a.date) - new Date(b.date));

        if (filteredShows.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No shows yet</h3>
                    <p>Click "Add Show" to get started tracking your tour!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filteredShows.map(show => {
            const stats = this.calculateStats(show);
            return this.createShowCard(show, stats);
        }).join('');

        // Add event listeners to action buttons
        filteredShows.forEach(show => {
            document.getElementById(`edit-${show.id}`)?.addEventListener('click', (e) => {
                e.stopPropagation();
                this.openModal(show.id);
            });
            document.getElementById(`delete-${show.id}`)?.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteShow(show.id);
            });
        });
    }

    createShowCard(show, stats) {
        const statusLabels = {
            critical: 'CRITICAL',
            warning: 'Warning',
            moderate: 'Moderate',
            good: 'Strong'
        };

        const velocityIcon = stats.salesVelocity > 5 ? '📈' : stats.salesVelocity > 2 ? '➡️' : '📉';
        const velocityClass = stats.salesVelocity > 5 ? 'velocity-up' : stats.salesVelocity > 2 ? 'velocity-neutral' : 'velocity-down';

        return `
            <div class="show-card ${stats.status}">
                <div class="show-header">
                    <div class="show-title">
                        <h3>${show.city}</h3>
                        <div class="show-date">${this.formatDate(show.date)} • ${show.venue}</div>
                    </div>
                    <div class="show-status ${stats.status}">${statusLabels[stats.status]}</div>
                </div>

                <div class="show-metrics">
                    <div class="metric">
                        <div class="metric-label">Sold</div>
                        <div class="metric-value">${show.ticketsSold}/${show.capacity}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Sell-Through</div>
                        <div class="metric-value">${stats.sellThrough.toFixed(1)}%</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Revenue</div>
                        <div class="metric-value">$${stats.revenue.toLocaleString()}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Promo Spend</div>
                        <div class="metric-value">$${show.promotionalSpend.toLocaleString()}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">Net Revenue</div>
                        <div class="metric-value">$${stats.netRevenue.toLocaleString()}</div>
                    </div>
                    <div class="metric">
                        <div class="metric-label">ROI</div>
                        <div class="metric-value">${stats.roi > 0 ? '+' : ''}${stats.roi.toFixed(0)}%</div>
                    </div>
                </div>

                <div class="show-progress">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span style="font-size: 0.875rem; color: var(--text-muted);">Capacity Progress</span>
                        <div class="velocity-indicator ${velocityClass}">
                            ${velocityIcon} ${stats.salesVelocity.toFixed(1)} tix/day
                        </div>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${stats.sellThrough}%; background: var(--${stats.status});"></div>
                    </div>
                    ${stats.daysUntil > 0 ? `
                        <div style="font-size: 0.875rem; color: var(--text-muted); margin-top: 0.5rem;">
                            ${stats.daysRemaining} days until show • Predicted final: ${Math.round(stats.predictedFinal)} tickets
                        </div>
                    ` : ''}
                </div>

                <div class="show-progress">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span style="font-size: 0.875rem; color: var(--text-muted);">Content Captured</span>
                        <span style="font-size: 0.875rem; font-weight: 600;">${stats.contentComplete}/${stats.contentTotal}</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${stats.contentProgress}%; background: var(--primary);"></div>
                    </div>
                </div>

                ${show.venueEmail || show.venuePhone || show.venueAddress ? `
                    <div class="contact-actions">
                        ${show.venueEmail ? `<a href="mailto:${show.venueEmail}" class="btn btn-small btn-secondary" onclick="event.stopPropagation()">📧 Email</a>` : ''}
                        ${show.venuePhone ? `<a href="tel:${show.venuePhone}" class="btn btn-small btn-secondary" onclick="event.stopPropagation()">📞 Call</a>` : ''}
                        ${show.venueAddress ? `<button class="btn btn-small btn-secondary" onclick="navigator.clipboard.writeText('${show.venueAddress}'); event.stopPropagation(); alert('Address copied!')">📍 Copy Address</button>` : ''}
                        ${show.venueAddress ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(show.venueAddress)}" target="_blank" class="btn btn-small btn-secondary" onclick="event.stopPropagation()">🗺️ Maps</a>` : ''}
                    </div>
                ` : ''}

                <div class="show-actions">
                    <button class="btn btn-small btn-primary" id="edit-${show.id}">Edit</button>
                    <button class="btn btn-small btn-secondary" id="delete-${show.id}">Delete</button>
                </div>
            </div>
        `;
    }

    renderCalendar() {
        const container = document.getElementById('calendar-container');

        // Get all months that have shows
        const months = new Map();
        this.shows.forEach(show => {
            const date = new Date(show.date);
            const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
            if (!months.has(monthKey)) {
                months.set(monthKey, []);
            }
            months.get(monthKey).push(show);
        });

        if (months.size === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No shows scheduled</h3>
                    <p>Add shows to see them on the calendar!</p>
                </div>
            `;
            return;
        }

        // Sort months
        const sortedMonths = Array.from(months.keys()).sort();

        container.innerHTML = sortedMonths.map(monthKey => {
            const [year, month] = monthKey.split('-').map(Number);
            return this.createMonthCalendar(year, month, months.get(monthKey));
        }).join('');
    }

    createMonthCalendar(year, month, shows) {
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Create show lookup by date
        const showsByDate = new Map();
        shows.forEach(show => {
            const date = new Date(show.date);
            const dayKey = date.getDate();
            showsByDate.set(dayKey, show);
        });

        let calendarHTML = `
            <div style="margin-bottom: 3rem;">
                <div class="calendar-month-header">${monthNames[month]} ${year}</div>
                <div class="calendar-grid">
                    ${dayNames.map(day => `<div class="calendar-day-header">${day}</div>`).join('')}
        `;

        // Empty cells before first day
        for (let i = 0; i < firstDay; i++) {
            calendarHTML += '<div class="calendar-day"></div>';
        }

        // Days of month
        for (let day = 1; day <= daysInMonth; day++) {
            const show = showsByDate.get(day);
            if (show) {
                const stats = this.calculateStats(show);
                calendarHTML += `
                    <div class="calendar-day has-show ${stats.status}">
                        <div class="calendar-day-number">${day}</div>
                        <div class="calendar-show-info">
                            <div style="font-weight: 600; margin-bottom: 0.25rem;">${show.city}</div>
                            <div>${stats.sellThrough.toFixed(0)}% sold</div>
                        </div>
                    </div>
                `;
            } else {
                calendarHTML += `
                    <div class="calendar-day">
                        <div class="calendar-day-number">${day}</div>
                    </div>
                `;
            }
        }

        calendarHTML += `
                </div>
            </div>
        `;

        return calendarHTML;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    saveShows() {
        localStorage.setItem('tourShows', JSON.stringify(this.shows));
    }

    loadShows() {
        const saved = localStorage.getItem('tourShows');
        return saved ? JSON.parse(saved) : [];
    }
}

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', () => {
    new TourDashboard();
});
