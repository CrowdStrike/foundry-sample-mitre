# Triage with MITRE ATT&CK

Triage with MITRE ATT&CK gives SOC analysts a MITRE-prioritized view of their endpoint detections. Its page plots your detections on the MITRE ATT&CK matrix, grouped by tactic, with a count and trend for each technique, so you can focus on a manageable set of detections. A ransomware remediation workflow lets you create Jira issues that notify IT and IR about a detection, either from the app or from the detection's details panel.

![The MITRE ATT&CK matrix page, with detection counts for techniques under Execution, Persistence, Defense Evasion, Credential Access, Discovery, and Command and Control](images/mitre-attack-matrix.png)

## Prerequisites

- **Falcon Foundry, Falcon Insight XDR, Falcon Next-Gen SIEM, or Charlotte Agentic SOAR.** Any one of these lets you [install Falcon Foundry apps](https://docs.crowdstrike.com/access?ft:originId=y3b1305d). The base [execution entitlement tier](https://docs.crowdstrike.com/access?ft:originId=oe5fed33) includes 10,000 action executions a month. The matrix shows the alerts in your CID, so it needs detections to display.
- **Jira (optional).** The Notify IT and Notify IR actions create issues in Jira Cloud. They need the Atlassian Jira plugin configured in **CrowdStrike Store** with an account that can read and write Jira work items (see [CrowdStrike Store app integrations](https://docs.crowdstrike.com/access?ft:originId=dfe838e5)). Without it, the matrix still works and the Jira actions show as not configured.
- **Scopes.** The app asks for **Alerts: read** to load the detections behind the matrix and the detection details panel, and **API integrations: read, write** to list your Jira accounts and create issues through the Jira plugin. **Custom storage: read, write** saves your Jira action settings and the history of issues the app creates in its collections. The app also requests `detects:read`, the scope for the older detections API, though it reads detections through the alerts API.
- **Roles.** Installing needs App User, App Developer, or Falcon Administrator. The app defines no roles of its own, so anyone in the CID can open it once it's installed.

## Install and use

1. Open the app in **Falcon Foundry > App catalog** and click **Install now**.
2. Accept the permissions and click **Save and install**.
3. Open **Mitre Chart** from the Falcon navigation to see your detections on the MITRE ATT&CK matrix. Filter by time range, and turn sub-techniques and trends on or off.
4. To set up the Jira actions, open **Mitre - Configure Actions Wizard**. Choose a Jira account, project, issue type, priority, and labels for **Notify IT** and **Notify IR**, and write a summary and description. Use **Insert variable** to fill in values such as the hostname, tactic, and technique from each detection.

![The ransomware remediation wizard, with Notify IT and Notify IR not yet configured](images/mitre-configure-wizard.png)

5. Open a detection in the Falcon console. The **Triage App** panel in the detection's details shows the remediation actions, creates a Jira issue for that detection, and lists the issues already created for it.
