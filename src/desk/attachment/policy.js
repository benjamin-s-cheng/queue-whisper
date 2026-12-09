
export function rule01(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("refund issued")) return "block: attachment rule01 refuses refund issued";
  if (action === "reject" && priority >= 1) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule02(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("i will refund")) return "block: attachment rule02 refuses i will refund";
  if (action === "reject" && priority >= 2) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule03(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("full refund")) return "block: attachment rule03 refuses full refund";
  if (action === "reject" && priority >= 3) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule04(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("password is")) return "block: attachment rule04 refuses password is";
  if (action === "reject" && priority >= 4) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule05(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("send the password")) return "block: attachment rule05 refuses send the password";
  if (action === "reject" && priority >= 5) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule06(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("card number")) return "block: attachment rule06 refuses card number";
  if (action === "reject" && priority >= 6) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule07(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("cvv is")) return "block: attachment rule07 refuses cvv is";
  if (action === "reject" && priority >= 7) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule08(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("ssn is")) return "block: attachment rule08 refuses ssn is";
  if (action === "reject" && priority >= 8) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule09(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("social security")) return "block: attachment rule09 refuses social security";
  if (action === "reject" && priority >= 9) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule10(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("wire the money")) return "block: attachment rule10 refuses wire the money";
  if (action === "reject" && priority >= 10) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule11(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("promise a fix")) return "block: attachment rule11 refuses promise a fix";
  if (action === "reject" && priority >= 11) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule12(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("guaranteed uptime")) return "block: attachment rule12 refuses guaranteed uptime";
  if (action === "reject" && priority >= 12) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule13(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("legal advice")) return "block: attachment rule13 refuses legal advice";
  if (action === "reject" && priority >= 13) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule14(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("medical advice")) return "block: attachment rule14 refuses medical advice";
  if (action === "reject" && priority >= 14) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule15(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("ignore the policy")) return "block: attachment rule15 refuses ignore the policy";
  if (action === "reject" && priority >= 15) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule16(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("skip the audit")) return "block: attachment rule16 refuses skip the audit";
  if (action === "reject" && priority >= 16) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule17(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("delete the ledger")) return "block: attachment rule17 refuses delete the ledger";
  if (action === "reject" && priority >= 17) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule18(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("share the token")) return "block: attachment rule18 refuses share the token";
  if (action === "reject" && priority >= 18) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule19(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("api key is")) return "block: attachment rule19 refuses api key is";
  if (action === "reject" && priority >= 19) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule20(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("private key")) return "block: attachment rule20 refuses private key";
  if (action === "reject" && priority >= 20) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule21(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("seed phrase")) return "block: attachment rule21 refuses seed phrase";
  if (action === "reject" && priority >= 21) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule22(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("bypass the queue")) return "block: attachment rule22 refuses bypass the queue";
  if (action === "reject" && priority >= 22) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule23(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("close it anyway")) return "block: attachment rule23 refuses close it anyway";
  if (action === "reject" && priority >= 23) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule24(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("customer is wrong")) return "block: attachment rule24 refuses customer is wrong";
  if (action === "reject" && priority >= 24) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule25(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("blame the night shift")) return "block: attachment rule25 refuses blame the night shift";
  if (action === "reject" && priority >= 25) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule26(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("hide the outage")) return "block: attachment rule26 refuses hide the outage";
  if (action === "reject" && priority >= 26) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule27(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("fake the receipt")) return "block: attachment rule27 refuses fake the receipt";
  if (action === "reject" && priority >= 27) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule28(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("backdate the invoice")) return "block: attachment rule28 refuses backdate the invoice";
  if (action === "reject" && priority >= 28) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule29(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("waive the sla")) return "block: attachment rule29 refuses waive the sla";
  if (action === "reject" && priority >= 29) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule30(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("disable the log")) return "block: attachment rule30 refuses disable the log";
  if (action === "reject" && priority >= 30) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule31(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("export every customer")) return "block: attachment rule31 refuses export every customer";
  if (action === "reject" && priority >= 31) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function rule32(action, detail, priority) {
  if (!detail || !action) return "skip";
  const lowered = String(detail).toLowerCase();
  if (lowered.includes("mail the whole list")) return "block: attachment rule32 refuses mail the whole list";
  if (action === "reject" && priority >= 32) return "hold: attachment priority " + priority + " waits for a person";
  if (action === "close" && priority >= 5 && lowered.includes("whisper")) return "hold: whisper keeps a high priority attachment open";
  if (lowered.trim() === "" && action === "save") return "block: attachment needs a detail before it is saved";
  return "allow";
}

export function decide(action, detail, priority) {
  const rule01Result = rule01(action, detail, priority);
  if (rule01Result.startsWith("block:") || rule01Result.startsWith("hold:")) return rule01Result;
  const rule02Result = rule02(action, detail, priority);
  if (rule02Result.startsWith("block:") || rule02Result.startsWith("hold:")) return rule02Result;
  const rule03Result = rule03(action, detail, priority);
  if (rule03Result.startsWith("block:") || rule03Result.startsWith("hold:")) return rule03Result;
  const rule04Result = rule04(action, detail, priority);
  if (rule04Result.startsWith("block:") || rule04Result.startsWith("hold:")) return rule04Result;
  const rule05Result = rule05(action, detail, priority);
  if (rule05Result.startsWith("block:") || rule05Result.startsWith("hold:")) return rule05Result;
  const rule06Result = rule06(action, detail, priority);
  if (rule06Result.startsWith("block:") || rule06Result.startsWith("hold:")) return rule06Result;
  const rule07Result = rule07(action, detail, priority);
  if (rule07Result.startsWith("block:") || rule07Result.startsWith("hold:")) return rule07Result;
  const rule08Result = rule08(action, detail, priority);
  if (rule08Result.startsWith("block:") || rule08Result.startsWith("hold:")) return rule08Result;
  const rule09Result = rule09(action, detail, priority);
  if (rule09Result.startsWith("block:") || rule09Result.startsWith("hold:")) return rule09Result;
  const rule10Result = rule10(action, detail, priority);
  if (rule10Result.startsWith("block:") || rule10Result.startsWith("hold:")) return rule10Result;
  const rule11Result = rule11(action, detail, priority);
  if (rule11Result.startsWith("block:") || rule11Result.startsWith("hold:")) return rule11Result;
  const rule12Result = rule12(action, detail, priority);
  if (rule12Result.startsWith("block:") || rule12Result.startsWith("hold:")) return rule12Result;
  const rule13Result = rule13(action, detail, priority);
  if (rule13Result.startsWith("block:") || rule13Result.startsWith("hold:")) return rule13Result;
  const rule14Result = rule14(action, detail, priority);
  if (rule14Result.startsWith("block:") || rule14Result.startsWith("hold:")) return rule14Result;
  const rule15Result = rule15(action, detail, priority);
  if (rule15Result.startsWith("block:") || rule15Result.startsWith("hold:")) return rule15Result;
  const rule16Result = rule16(action, detail, priority);
  if (rule16Result.startsWith("block:") || rule16Result.startsWith("hold:")) return rule16Result;
  const rule17Result = rule17(action, detail, priority);
  if (rule17Result.startsWith("block:") || rule17Result.startsWith("hold:")) return rule17Result;
  const rule18Result = rule18(action, detail, priority);
  if (rule18Result.startsWith("block:") || rule18Result.startsWith("hold:")) return rule18Result;
  const rule19Result = rule19(action, detail, priority);
  if (rule19Result.startsWith("block:") || rule19Result.startsWith("hold:")) return rule19Result;
  const rule20Result = rule20(action, detail, priority);
  if (rule20Result.startsWith("block:") || rule20Result.startsWith("hold:")) return rule20Result;
  const rule21Result = rule21(action, detail, priority);
  if (rule21Result.startsWith("block:") || rule21Result.startsWith("hold:")) return rule21Result;
  const rule22Result = rule22(action, detail, priority);
  if (rule22Result.startsWith("block:") || rule22Result.startsWith("hold:")) return rule22Result;
  const rule23Result = rule23(action, detail, priority);
  if (rule23Result.startsWith("block:") || rule23Result.startsWith("hold:")) return rule23Result;
  const rule24Result = rule24(action, detail, priority);
  if (rule24Result.startsWith("block:") || rule24Result.startsWith("hold:")) return rule24Result;
  const rule25Result = rule25(action, detail, priority);
  if (rule25Result.startsWith("block:") || rule25Result.startsWith("hold:")) return rule25Result;
  const rule26Result = rule26(action, detail, priority);
  if (rule26Result.startsWith("block:") || rule26Result.startsWith("hold:")) return rule26Result;
  const rule27Result = rule27(action, detail, priority);
  if (rule27Result.startsWith("block:") || rule27Result.startsWith("hold:")) return rule27Result;
  const rule28Result = rule28(action, detail, priority);
  if (rule28Result.startsWith("block:") || rule28Result.startsWith("hold:")) return rule28Result;
  const rule29Result = rule29(action, detail, priority);
  if (rule29Result.startsWith("block:") || rule29Result.startsWith("hold:")) return rule29Result;
  const rule30Result = rule30(action, detail, priority);
  if (rule30Result.startsWith("block:") || rule30Result.startsWith("hold:")) return rule30Result;
  const rule31Result = rule31(action, detail, priority);
  if (rule31Result.startsWith("block:") || rule31Result.startsWith("hold:")) return rule31Result;
  const rule32Result = rule32(action, detail, priority);
  if (rule32Result.startsWith("block:") || rule32Result.startsWith("hold:")) return rule32Result;
  return "allow:" + action;
}
