# Run Prisma CLI inside a Linux Docker container to avoid Windows binary issues.
# Usage:
#   .\scripts\prisma.ps1 migrate dev --name <name>
#   .\scripts\prisma.ps1 migrate deploy
#   .\scripts\prisma.ps1 db push
#   .\scripts\prisma.ps1 db pull
#   .\scripts\prisma.ps1 studio
param(
    [Parameter(ValueFromRemainingArguments)]
    [string[]]$PrismaArgs = @("migrate", "dev")
)

$RepoRoot = Split-Path -Parent $PSScriptRoot
$DbUrl = "postgresql://postgres:password@ehtiyoj_db:5432/ehtiyoj"
$PrismaCmd = $PrismaArgs -join " "

docker run --rm `
    --network ehtiyoj_app_default `
    -v "${RepoRoot}:/app" `
    -w /app/apps/api `
    -e "DATABASE_URL=$DbUrl" `
    node:24-alpine `
    sh -c "../../node_modules/.bin/prisma $PrismaCmd"
