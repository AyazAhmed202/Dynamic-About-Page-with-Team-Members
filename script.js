
      const STORAGE_KEY = "nexacore_team_v1";
      const ROLES = ["All","Developer","Designer","Manager","Marketing","DevOps","Data Scientist",
      ];

      const defaultTeam = [
        {
          id: 1,
          name: "Ali Khan",
          role: "Developer",
          img: "",
          bio: "Full-stack engineer specializing in React and Node.js. Loves clean APIs and even cleaner commits. 5 years shipping production code.",
          linkedin: "https://linkedin.com",
          github: "https://github.com",
        },
        {
          id: 2,
          name: "Huzaifa Ghouri",
          role: "Designer",
          img: "",
          bio: "Product designer who lives at the intersection of data and delight. Ex-Google. Obsessed with typography and whitespace.",
          linkedin: "https://linkedin.com",
          github: "",
        },
        {
          id: 3,
          name: "Rohit Kumar",
          role: "Manager",
          img: "",
          bio: "Engineering manager with a background in SRE. Brings calm to chaos and turns roadmaps into reality. Certified PMP.",
          linkedin: "https://linkedin.com",
          github: "https://github.com",
        },
        {
          id: 4,
          name: "Yasir Khan ",
          role: "Developer",
          img: "",
          bio: "Backend architect. Talks fluently to PostgreSQL, Redis, and Kafka. Built systems handling 10M+ req/day.",
          linkedin: "",
          github: "https://github.com",
        },
        {
          id: 5,
          name: "Ahmed Ghazi",
          role: "Designer",
          img: "",
          bio: "UX researcher turned visual designer. Passionate about accessibility-first design and inclusive product experiences.",
          linkedin: "https://linkedin.com",
          github: "",
        },
        {
          id: 6,
          name: "Nifil QUreshi",
          role: "DevOps",
          img: "",
          bio: "Infrastructure wizard. Terraform, Kubernetes, and AWS are his native languages. Keeps the lights on and SLAs green.",
          linkedin: "https://linkedin.com",
          github: "https://github.com",
        },
      ];

      let team = [];
      let editId = null;
      let activeFilter = "All";

      function loadTeam() {
        try {
          const s = localStorage.getItem(STORAGE_KEY);
          team = s ? JSON.parse(s) : [...defaultTeam];
        } catch (e) {
          team = [...defaultTeam];
        }
      }
      function saveTeam() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(team));
        } catch (e) {}
      }
      function nextId() {
        return team.length ? Math.max(...team.map((m) => m.id)) + 1 : 1;
      }

      function initials(name) {
        return name
          .split(" ")
          .map((p) => p[0] || "")
          .join("")
          .toUpperCase()
          .slice(0, 2);
      }

      function filterTeam() {
        const q = document.getElementById("searchInput").value.toLowerCase();
        const visible = team.filter((m) => {
          const matchRole = activeFilter === "All" || m.role === activeFilter;
          const matchSearch =
            m.name.toLowerCase().includes(q) ||
            m.role.toLowerCase().includes(q);
          return matchRole && matchSearch;
        });
        renderCards(visible);
      }

      function setFilter(role) {
        activeFilter = role;
        document.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.role === role);
        });
        filterTeam();
      }

      function renderFilters() {
        const wrap = document.getElementById("filterBtns");
        wrap.innerHTML = ROLES.map(
          (r) =>
            `<button class="filter-btn${r === activeFilter ? " active" : ""}" data-role="${r}" onclick="setFilter('${r}')">${r}</button>`,
        ).join("");
      }

      function renderCards(list) {
        const grid = document.getElementById("teamGrid");
        if (!list.length) {
          grid.innerHTML =
            '<div class="empty-state">No team members found. Try a different search or filter.</div>';
          return;
        }
        grid.innerHTML = list
          .map((m) => {
            const av = m.img
              ? `<img src="${m.img}" alt="${m.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
              : "";
            const fb = `<div class="card-avatar" style="${m.img ? "display:none" : ""}">${initials(m.name)}</div>`;
            const li = m.linkedin
              ? `<a class="social-btn" href="${m.linkedin}" target="_blank" title="LinkedIn">in</a>`
              : "";
            const gh = m.github
              ? `<a class="social-btn" href="${m.github}" target="_blank" title="GitHub">GH</a>`
              : "";
            const view = `<a class="social-btn" onclick="openProfile(${m.id})" title="View profile" style="cursor:pointer">👁</a>`;
            return `<div class="team-card" id="tc_${m.id}">
      <div class="card-img-wrap">
        ${av}${fb}
        <div class="card-overlay">${view}${li}${gh}</div>
      </div>
      <div class="card-body">
        <div class="card-name">${m.name}</div>
        <div class="role-badge">${m.role}</div>
        <div class="card-bio">${m.bio || "No bio provided."}</div>
        <div class="card-actions">
          <button class="card-edit-btn" onclick="openEditModal(${m.id})">✏ Edit</button>
          <button class="card-del-btn" onclick="deleteMember(${m.id})">✕ Delete</button>
        </div>
      </div>
    </div>`;
          })
          .join("");
      }

      function renderAdmin() {
        const wrap = document.getElementById("adminTable");
        if (!team.length) {
          wrap.innerHTML =
            '<p style="color:#8884a0;font-size:.875rem">No members yet.</p>';
          return;
        }
        wrap.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:.85rem">
    <thead><tr style="border-bottom:1px solid #2e2e44">
      <th style="text-align:left;padding:.5rem .75rem;color:#8884a0;font-weight:500">Name</th>
      <th style="text-align:left;padding:.5rem .75rem;color:#8884a0;font-weight:500">Role</th>
      <th style="text-align:left;padding:.5rem .75rem;color:#8884a0;font-weight:500">LinkedIn</th>
      <th style="text-align:left;padding:.5rem .75rem;color:#8884a0;font-weight:500">GitHub</th>
      <th style="padding:.5rem .75rem;color:#8884a0;font-weight:500">Actions</th>
    </tr></thead><tbody>
    ${team
      .map(
        (m) => `<tr style="border-bottom:1px solid rgba(46,46,68,.5)">
      <td style="padding:.55rem .75rem;color:#e8e6f0">${m.name}</td>
      <td style="padding:.55rem .75rem"><span class="role-badge" style="margin:0">${m.role}</span></td>
      <td style="padding:.55rem .75rem;color:#8884a0">${m.linkedin ? '<span style="color:#4ade80">✓</span>' : '<span style="color:#8884a0">—</span>'}</td>
      <td style="padding:.55rem .75rem;color:#8884a0">${m.github ? '<span style="color:#4ade80">✓</span>' : '<span style="color:#8884a0">—</span>'}</td>
      <td style="padding:.55rem .75rem;text-align:center;display:flex;gap:.4rem;justify-content:center">
        <button class="card-edit-btn" onclick="openEditModal(${m.id})">Edit</button>
        <button class="card-del-btn" onclick="deleteMember(${m.id})">Delete</button>
      </td>
    </tr>`,
      )
      .join("")}
    </tbody></table>`;
      }

      function render() {
        renderFilters();
        filterTeam();
        renderAdmin();
      }

      function openAddModal() {
        editId = null;
        document.getElementById("modalTitle").textContent = "Add Team Member";
        ["name", "role", "img", "bio", "linkedin", "github"].forEach(
          (f) => (document.getElementById("f_" + f).value = ""),
        );
        openModal("formModal");
      }

      function openEditModal(id) {
        const m = team.find((x) => x.id === id);
        if (!m) return;
        editId = id;
        document.getElementById("modalTitle").textContent = "Edit Team Member";
        document.getElementById("f_name").value = m.name || "";
        document.getElementById("f_role").value = m.role || "";
        document.getElementById("f_img").value = m.img || "";
        document.getElementById("f_bio").value = m.bio || "";
        document.getElementById("f_linkedin").value = m.linkedin || "";
        document.getElementById("f_github").value = m.github || "";
        openModal("formModal");
      }

      function saveMember() {
        const name = document.getElementById("f_name").value.trim();
        const role = document.getElementById("f_role").value;
        if (!name || !role) {
          showToast("Name and role are required.", "error");
          return;
        }
        const data = {
          name,
          role,
          img: document.getElementById("f_img").value.trim(),
          bio: document.getElementById("f_bio").value.trim(),
          linkedin: document.getElementById("f_linkedin").value.trim(),
          github: document.getElementById("f_github").value.trim(),
        };
        if (editId) {
          const i = team.findIndex((m) => m.id === editId);
          if (i > -1) team[i] = { ...team[i], ...data };
          showToast("Member updated successfully!");
        } else {
          team.push({ id: nextId(), ...data });
          showToast("Member added successfully!");
        }
        saveTeam();
        render();
        closeModal("formModal");
      }

      function deleteMember(id) {
        if (!confirm("Delete this team member?")) return;
        team = team.filter((m) => m.id !== id);
        saveTeam();
        render();
        showToast("Member removed.");
      }

      function openProfile(id) {
        const m = team.find((x) => x.id === id);
        if (!m) return;
        const av = m.img
          ? `<div class="pm-avatar"><img src="${m.img}" alt="${m.name}" onerror="this.parentElement.innerHTML='${initials(m.name)}'"></div>`
          : `<div class="pm-avatar">${initials(m.name)}</div>`;
        const li = m.linkedin
          ? `<a class="pm-link" href="${m.linkedin}" target="_blank">💼 LinkedIn</a>`
          : "";
        const gh = m.github
          ? `<a class="pm-link" href="${m.github}" target="_blank">🐙 GitHub</a>`
          : "";
        document.getElementById("profileContent").innerHTML = `
    <div class="pm-header">${av}
      <div class="pm-name">${m.name}</div>
      <div class="pm-role">${m.role}</div>
    </div>
    <div class="pm-bio">${m.bio || "No bio available."}</div>
    ${li || gh ? `<div class="pm-links">${li}${gh}</div>` : ""}
  `;
        openModal("profileModal");
      }

      function openModal(id) {
        document.getElementById(id).classList.add("open");
      }
      function closeModal(id) {
        document.getElementById(id).classList.remove("open");
      }

      function showToast(msg, type = "") {
        const t = document.getElementById("toast");
        t.textContent = msg;
        t.className = "toast show" + (type ? " " + type : "");
        setTimeout(() => {
          t.classList.remove("show");
        }, 2800);
      }

      document.querySelectorAll(".modal-backdrop").forEach((b) => {
        b.addEventListener("click", (e) => {
          if (e.target === b) b.classList.remove("open");
        });
      });

      loadTeam();
      render();
    