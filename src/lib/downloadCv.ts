import { profile } from "../data";

/** Triggers a download of the CV PDF (works from voice and keyboard commands too). */
export function downloadCv() {
  const a = document.createElement("a");
  a.href = profile.cv;
  a.download = "David_Momoh_CV.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
