param([switch]$ConfigureOnly)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
$envFile = Join-Path (Get-Location) '.env.local'
$contents = [IO.File]::ReadAllText($envFile)
$match = [regex]::Match($contents, '(?m)^STRIPE_SECRET_KEY=((?:sk|rk)_test_[A-Za-z0-9_]+)\s*$')
if (-not $match.Success) { throw 'Stripe test key has not been configured.' }
$env:STRIPE_API_KEY = $match.Groups[1].Value
$command = Get-Command stripe -ErrorAction SilentlyContinue
if ($command) {
    $stripe = $command.Source
} else {
    $package = Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Filter 'Stripe.StripeCli*' | Select-Object -First 1
    if (-not $package) { throw 'Stripe CLI is not installed.' }
    $stripe = (Get-ChildItem -LiteralPath $package.FullName -Filter stripe.exe -Recurse | Select-Object -First 1).FullName
}
try {
    $events = 'checkout.session.completed,customer.subscription.created,customer.subscription.updated,customer.subscription.deleted'
    if ($ConfigureOnly) {
        $output = & $stripe listen --events $events --forward-to 'http://127.0.0.1:3001/api/billing/webhook/' --print-secret 2>&1
        $secret = [regex]::Match(($output -join "`n"), 'whsec_[A-Za-z0-9]+').Value
        if ($LASTEXITCODE -ne 0 -or -not $secret) { throw 'Stripe CLI could not obtain a signing secret. Verify the sandbox key and CLI permissions.' }
        $line = "STRIPE_WEBHOOK_SECRET=$secret"
        if ($contents -match '(?m)^STRIPE_WEBHOOK_SECRET=.*$') {
            $contents = [regex]::Replace($contents, '(?m)^STRIPE_WEBHOOK_SECRET=.*$', $line)
        } else {
            $contents = $contents.TrimEnd() + "`r`n$line`r`n"
        }
        [IO.File]::WriteAllText($envFile, $contents, [Text.UTF8Encoding]::new($false))
        Write-Host 'Test webhook signing secret saved locally.'
    } else {
        $ErrorActionPreference = 'Continue'
        & $stripe listen --events $events --forward-to 'http://127.0.0.1:3001/api/billing/webhook/' 2>&1 | ForEach-Object {
            $_.ToString() -replace 'whsec_[A-Za-z0-9]+', '[signing secret hidden]'
        }
    }
} finally {
    Remove-Item Env:STRIPE_API_KEY -ErrorAction SilentlyContinue
}
