---
layout: base.njk
permalink: /safety-and-security/
title: "Fifth Third Bank Account Takeover and the Two-Week Freeze | 5th 3rd Worse"
heading: "“Safety and security”"
description: "A caregiver took over a Fifth Third Bank account and changed the contact details. With Power of Attorney in hand, the family had to wait two weeks to fix it."
---
{% from "ad.njk" import ad %}
<div class="prose">
<p class="lede">Fifth Third told us its rules were there for safety and security. Here is who those rules stopped.</p>
</div>
<div class="scroll" tabindex="0" role="region" aria-label="Who the rules stopped">
<table>
<thead><tr><th scope="col">Who</th><th scope="col">What they wanted</th><th scope="col">What happened</th></tr></thead>
<tbody>
<tr class="bad"><th scope="row">The caregiver</th><td>Change the contact information</td><td>Changed, and $550 sent about five minutes later</td></tr>
<tr class="bad"><th scope="row">The caregiver</th><td>Receive Zelle payments after the fraud report</td><td>{{ ledger.after.count }} sent, {{ ledger.after.cents | usd }}</td></tr>
<tr><th scope="row">My uncle</th><td>Get help without a voice</td><td>Phone menus</td></tr>
<tr><th scope="row">His family</th><td>Report the fraud</td><td>Refused, until the seventh or eighth call</td></tr>
<tr class="bad"><th scope="row">His family</th><td>Set up a new, safe online banking ID, as instructed</td><td>The compromised login was switched back on</td></tr>
<tr><th scope="row">His family, with Power of Attorney</th><td>Correct the contact information</td><td>Wait two weeks</td></tr>
</tbody>
</table>
</div>
<div class="prose">

## The lock went on after the burglary

The caregiver was able to compromise the account and replace the contact information on it. That matters more than it sounds. Contact details help a bank decide who it’s talking to. Change them, and the bank’s own security starts working for the wrong person.

We obtained Power of Attorney on November 9, 20 days after the fraud report. We expected to correct the record that day. Instead Fifth Third slow-walked the verification, and its two-week freeze policy meant two more weeks before we could correct any of the compromised information.

The fraud didn’t wait for the paperwork. Another {{ ledger.afterPoa.count }} payments to the caregiver, {{ ledger.afterPoa.cents | usd }}, posted after November 9. So did [every one of the cash advances](/ledger/).

A waiting period can be a sensible protection. It should slow down the person taking over an account. Here it slowed down the people taking it back.

{{ ad("middle", site, dev) }}

## Six minutes for them, two weeks for us

The entire time the fraud was going on, my uncle was getting push notifications about every transaction. These arrived on November 13, 24 days after the fraud report and four days after we had Power of Attorney:

{% include "alerts-nov13.njk" %}

A new phone number on Zelle, new contact information and a $550 payment, in about six minutes, before sunrise. No freeze. No waiting period. Fifth Third’s systems saw each step clearly enough to send an alert about it, and not one of them stopped it.

The two-week wait was for us.

## Honesty was the wrong answer

The entire time, they told me they couldn’t and wouldn’t do anything to help me, because I was honest about not being my uncle. I wasn’t the first. The person who called for him before me was refused again and again, and only got through on the seventh or eighth try. I believe that if I had lied and said I was him, they would have helped.

The rules don’t require anybody to lie. The [official interpretation of Regulation E](https://www.law.cornell.edu/cfr/text/12/appendix-Supplement_I_to_part_1005) says notice from a person acting on the customer’s behalf is valid, and its own example is a customer who is hospitalized. A bank may ask for appropriate documentation. It’s hard to see how that becomes “we can’t do anything.”

I didn’t lie. But think about what that says about the security. If it stops a relative who tells the truth and would wave through one who doesn’t, it isn’t checking who you are. It’s checking whether you’re willing to lie.

## They re-enabled the compromised login

The branch told us the online account had been removed. The fraud line told us online access was blocked. Support told us to sign up for a new online banking ID. Three parts of one bank, three descriptions of the same account.

So we asked the obvious question: would the block stop us from setting up the new ID? We asked them to clear the way for it. Instead they turned the old login back on, the one we had reported as compromised, and did nothing to secure it.

{% include "text-nov13.njk" %}

It was disabled again, and fixing it meant another trip to the branch. Now look at [what posted on November 12 and 13](/ledger/): three cash advances, and $950 to the caregiver.

## What competent would look like

None of this needs exotic technology:

- **Stop paying the recipient of the reported transfers.** One blocked recipient on October 20 would have saved {{ ledger.after.cents | usd }}.
- **Don’t lend into an open fraud report.** A cash advance on a disputed account should wait for a human.
- **Treat a recent contact change as evidence.** When fraud is reported, the last known-good details deserve more trust than the newest ones.
- **Never re-enable a compromised login.** Retire it for good and issue a new one.
- **Hold payments after a contact change.** The freeze belongs on the money going out, not on the family fixing the record.
- **Notice the pattern.** Sixteen payments to one person posting on one day is not how anybody pays anybody.
- **Give one person the case.** We ended up with four separate fraud cases for one ongoing fraud. It needed somebody with a name, a direct line and the authority to act.
- **Offer a way in that isn’t a voice call.** [Some customers don’t have a voice.](/no-voice/)

They call it safety and security. To us, everything about it smacks of technological incompetence.

</div>
