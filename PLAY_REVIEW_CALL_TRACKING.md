# AucWin Android — Call tracking review checklist (2.0.4 / version code 5)

## Declared use case

Enterprise CRM: authorized employees voluntarily enable automatic tracking of outbound calls initiated from a lead or customer in AucWin. The app uses READ_CALL_LOG to match an outgoing call and READ_PHONE_STATE to detect when the call ends, including when the CRM is backgrounded. It sends the matched call timestamp, answered/not-answered outcome, and duration to the employee's company workspace for activity history and reporting. It does not request SMS permissions, upload unrelated call history, or record call audio.

Automatic call tracking is optional; users can decline permission and still dial a contact. They can enable or disable tracking in More > My Calls. This use case still requires Google Play approval for the restricted Call Log permission.

## Reviewer steps (must confirm using a real Android test device)

1. Install a fresh copy of the new release or use an account/device where call tracking has not been enabled. Provide a working reviewer account and workspace through Play Console App access; use non-production demo records and a test phone number.
2. Sign in and open Leads > select a test lead > Call. Alternatively open More > Customers > select a test customer > Call.
3. On the prominent "Enable CRM call tracking?" disclosure, select Continue.
4. Accept the Android permissions for call logs and phone state. Verify the system prompt occurs before the phone dialer opens.
5. Complete a test call using the Android dialer, then return to the CRM. Open the lead/customer activity timeline or More > My Calls and verify the matched timestamp, outcome and duration. Also verify background completion.
6. In More > My Calls, select Turn off tracking. Repeat a test call; dialing should still work and no automatic outcome/duration should be uploaded.
7. On a fresh install, repeat the flow with Not now and with Android permission denial. Confirm the dialer still opens and no automatic call tracking is armed. If OS permission was permanently denied, use Android app permission settings and enable tracking again in My Calls.

## Submission checklist

- Verify the signed AAB's version code is higher than every previously uploaded version in Play Console.
- Record the above flow on a real Android device, with no private customer data; include disclosure, Android permission prompts, actual test call, and CRM result.
- Update App access instructions with valid demo credentials and accessible video evidence. Do not include passwords in the video.
- Accurately declare the Call Log permission under the eligible enterprise CRM use case only if it meets Google's core-functionality requirements, and align Data safety and privacy policy with actual data handling.
- Do not claim automatic tracking works in review until device tests pass. Approval is not guaranteed.

## Local automated validation

Run from the repository root:
`node tests/callTracking.test.cjs`

The tests cover consent ordering, denial, disabled-mode calling, cancel on dialer error, unsupported platform, and JS/JSX parsing via mocked native dependencies. They do not replace an actual Android permission or call-log test.
