# Acquired (React + Vite)

## Se `npm run dev` falhar no PowerShell (Windows)

O erro *"running scripts is disabled on this system"* acontece porque o PowerShell bloqueia `npm.ps1`.

**Opção A — usar o ficheiro batch (recomendado)**  
Faz duplo clique em `dev.bat` ou na pasta do projeto:

```bat
dev.bat
```

**Opção B — no PowerShell, usa `npm.cmd` em vez de `npm`:**

```powershell
npm.cmd run dev
```

**Opção C — Prompt de Comandos (cmd.exe):**

```bat
cd Desktop\Expermento
npm run dev
```

**Opção D — alterar a política só para o teu utilizador** (opcional):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Depois `npm run dev` volta a funcionar no PowerShell.

---

## Scripts

| Comando | Descrição |
|--------|-----------|
| `npm.cmd run dev` | Servidor local (http://localhost:5173) |
| `npm.cmd run build` | Build de produção |
| `npm.cmd run preview` | Pré-visualizar o build |

## Rotas (menu)

| Caminho | Página |
|---------|--------|
| `/` | Início (landing) |
| `/episodios` | Últimos episódios |
| `/arquivo` | Arquivo por ano |
| `/sobre` | Sobre o podcast |
| `/comunidade` | Comunidade |
| `/contacto` | Contacto |
