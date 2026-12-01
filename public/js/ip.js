const ipTools = document.querySelector("#ip-tools");
ipTools.innerHTML = `
	<div class="ip-tools-inner">
		<form class="ip-lookup-form" id="ip-lookup-form">
			<div class="ip-lookup-row">
				<label class="ip-lookup-label" for="ip-address">IP address</label>
				<div class="ip-lookup-control">
					<input class="ip-lookup-input" id="ip-address" name="ip-address" type="text" inputmode="decimal" autocomplete="off" placeholder="e.g. 8.8.8.8" aria-describedby="ip-lookup-status">
					<button class="ip-lookup-button" type="submit">WHOIS lookup</button>
				</div>
			</div>
			<p class="ip-lookup-status" id="ip-lookup-status" role="status" aria-live="polite"></p>
		</form>
		<form class="ping-lookup-form" id="ping-lookup-form" action="https://www.ipaddressguide.com/ping" method="post" target="_blank" rel="noopener">
			<div class="ip-lookup-row">
				<label class="ip-lookup-label" for="ping-ip-address">Ping IPv4</label>
				<div class="ip-lookup-control">
					<input class="ip-lookup-input" id="ping-ip-address" name="host" type="text" inputmode="decimal" autocomplete="off" placeholder="e.g. 8.8.8.8" aria-describedby="ping-lookup-status">
					<button class="ip-lookup-button" type="submit">Ping</button>
				</div>
			</div>
			<p class="ip-lookup-status" id="ping-lookup-status" role="status" aria-live="polite"></p>
		</form>
		<form class="oui-lookup-form" id="oui-lookup-form">
			<div class="ip-lookup-row">
				<label class="ip-lookup-label" for="mac-address">MAC address</label>
				<div class="ip-lookup-control">
					<input class="ip-lookup-input" id="mac-address" name="mac-address" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. 00:1A:2B:3C:4D:5E" aria-describedby="oui-lookup-status">
					<button class="ip-lookup-button" type="submit">MAC lookup</button>
				</div>
			</div>
			<p class="ip-lookup-status" id="oui-lookup-status" role="status" aria-live="polite"></p>
		</form>
	</div>
`;

const ipLookupForm = document.querySelector("#ip-lookup-form");
const ipAddressInput = document.querySelector("#ip-address");
const ipLookupStatus = document.querySelector("#ip-lookup-status");
const pingLookupForm = document.querySelector("#ping-lookup-form");
const pingIpAddressInput = document.querySelector("#ping-ip-address");
const pingLookupStatus = document.querySelector("#ping-lookup-status");
const ouiLookupForm = document.querySelector("#oui-lookup-form");
const macAddressInput = document.querySelector("#mac-address");
const ouiLookupStatus = document.querySelector("#oui-lookup-status");

function isIPv4Address(value) {
	const parts = value.split(".");
	return parts.length === 4 && parts.every((part) => (
		/^\d{1,3}$/.test(part) && Number(part) <= 255
	));
}

function isMacAddress(value) {
	return /^(?:[0-9a-f]{12}|(?:[0-9a-f]{2}:){5}[0-9a-f]{2}|(?:[0-9a-f]{2}-){5}[0-9a-f]{2}|(?:[0-9a-f]{4}\.){2}[0-9a-f]{4})$/i.test(value);
}

ipLookupForm.addEventListener("submit", (event) => {
	event.preventDefault();
	const ipAddress = ipAddressInput.value.trim();

	if (!isIPv4Address(ipAddress)) {
		ipLookupStatus.textContent = "Enter a valid IPv4 address (for example, 8.8.8.8).";
		ipAddressInput.setAttribute("aria-invalid", "true");
		ipAddressInput.focus();
		return;
	}

	ipAddressInput.removeAttribute("aria-invalid");
	ipLookupStatus.textContent = "";
	window.open(`https://www.whois.com/whois/${encodeURIComponent(ipAddress)}`, "_blank", "noopener,noreferrer");
});

ipAddressInput.addEventListener("input", () => {
	ipAddressInput.removeAttribute("aria-invalid");
	ipLookupStatus.textContent = "";
});

pingLookupForm.addEventListener("submit", (event) => {
	const ipAddress = pingIpAddressInput.value.trim();

	if (!isIPv4Address(ipAddress)) {
		event.preventDefault();
		pingLookupStatus.textContent = "Enter a valid IPv4 address (for example, 8.8.8.8).";
		pingIpAddressInput.setAttribute("aria-invalid", "true");
		pingIpAddressInput.focus();
		return;
	}

	pingIpAddressInput.value = ipAddress;
	pingIpAddressInput.removeAttribute("aria-invalid");
	pingLookupStatus.textContent = "";
});

pingIpAddressInput.addEventListener("input", () => {
	pingIpAddressInput.removeAttribute("aria-invalid");
	pingLookupStatus.textContent = "";
});

ouiLookupForm.addEventListener("submit", (event) => {
	event.preventDefault();
	const macAddress = macAddressInput.value.trim();

	if (!isMacAddress(macAddress)) {
		ouiLookupStatus.textContent = "Enter a valid 48-bit MAC address (for example, 00:1A:2B:3C:4D:5E or 001A.2B3C.4D5E).";
		macAddressInput.setAttribute("aria-invalid", "true");
		macAddressInput.focus();
		return;
	}

	macAddressInput.removeAttribute("aria-invalid");
	ouiLookupStatus.textContent = "";
	window.open(`https://maclookup.app/search/result?mac=${encodeURIComponent(macAddress)}`, "_blank", "noopener,noreferrer");
});

macAddressInput.addEventListener("input", () => {
	macAddressInput.removeAttribute("aria-invalid");
	ouiLookupStatus.textContent = "";
});