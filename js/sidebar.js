// sidebar.js — injects sidebar HTML
function injectSidebar() {
  const html = `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <h1>🌸 Tesouraria<br>UFADS</h1>
      <span>Departamento de Mulheres</span>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">Principal</div>
      <a href="dashboard.html" class="nav-link"><span class="icon">📊</span> Dashboard</a>
      <div class="nav-section">Caixa</div>
      <a href="caixa.html" class="nav-link"><span class="icon">💰</span> Controle de Caixa</a>
      <div class="nav-section">Uniformes</div>
      <a href="uniforme-festividade.html" class="nav-link"><span class="icon">👗</span> Uniforme Festividade</a>
      <a href="uniforme-pandeiro.html" class="nav-link"><span class="icon">🥁</span> Uniforme Pandeiro</a>
      <div class="nav-section">Gestão</div>
      <a href="congregacoes.html" class="nav-link"><span class="icon">⛪</span> Congregações</a>
      <a href="mulheres.html" class="nav-link"><span class="icon">👩</span> Mulheres</a>
      <a href="vendas.html" class="nav-link"><span class="icon">🛒</span> Vendas</a>
      <div class="nav-section">Relatórios</div>
      <a href="relatorios.html" class="nav-link"><span class="icon">📋</span> Relatórios</a>
    </nav>
    <div class="sidebar-footer">
      <div class="sidebar-user">
        Administradora<br>
        <strong>Rayssa</strong>
      </div>
      <button class="btn-logout" onclick="logout()">Sair do Sistema</button>
    </div>
  </aside>`;
  document.body.insertAdjacentHTML('afterbegin', html);
  setActiveNav();
}
