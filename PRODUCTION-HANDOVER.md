# Production handover checklist

## Completed

- [x] Production Vercel project created and linked
- [x] Apex domain connected
- [x] `www` domain connected
- [x] TLS and HTTP 200 verified on both domains
- [x] API health endpoint verified
- [x] Automated suite passed: 17 of 17
- [x] Latest public-site copy and assistant wording prepared
- [x] Production source tracked in GitHub
- [x] Staging deployment retired after production verification

## Live-service activation still requires owner credentials

- [ ] Production Supabase configuration
- [ ] Approved restaurant menu, prices, phone, address, hours and delivery rules
- [ ] Verified Yoco merchant keys and webhook
- [ ] Verified WhatsApp Business Cloud account and webhook
- [ ] Explicit live approvals enabled only after validation
- [ ] End-to-end live order and payment test with the restaurant owner

## Handover position

The public production website is ready and safely deployed. Real ordering, payments, database writes and WhatsApp sending remain disabled until the restaurant owner provides and approves the external accounts and business data. This prevents accidental orders or money movement during handover.
