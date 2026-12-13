# Crea una carpeta por agente (AGENTS.md). Se corre una vez desde la raíz del repo:
#   .\scripts\worktrees.ps1            crea las que falten
#   .\scripts\worktrees.ps1 -WhatIf    solo muestra lo que haría
[CmdletBinding(SupportsShouldProcess)]
param()
$ErrorActionPreference = 'Stop'

$raiz = Split-Path -Parent $PSScriptRoot
if ($PSCmdlet.ShouldProcess($raiz, 'git fetch origin')) {
    git -C $raiz fetch origin
    if ($LASTEXITCODE -ne 0) { throw 'git fetch fallo' }
}

foreach ($cli in 'b', 'c', 'd') {
    $ruta = Join-Path (Split-Path -Parent $raiz) "syntidev-plus-$cli"
    if (Test-Path $ruta) { Write-Output "Ya existe, se salta: $ruta"; continue }
    if ($PSCmdlet.ShouldProcess($ruta, 'git worktree add --detach origin/main')) {
        git -C $raiz worktree add --detach $ruta origin/main
        if ($LASTEXITCODE -ne 0) { throw "git worktree add fallo: $ruta" }
    }
}

git -C $raiz worktree list
