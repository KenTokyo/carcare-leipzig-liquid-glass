// Öffnet Adressen in WebKit, der Technik von Safari, und gibt das Ergebnis eines Skripts aus. Gebaut und gestartet von safari.mjs.
//   safari <skriptdatei> <ordner für Bilder oder -> name,breite,hoehe,adresse …
// Die Fenster liegen außerhalb des Bildschirms. Aufgenommen wird nur das eigene Fenster, so wie das System es zusammensetzt
// (mit Weichzeichner, aber ohne laufende Filme). `takeSnapshot` taugt dafür nicht: Es zeichnet keinen Weichzeichner.
import AppKit
import WebKit

typealias Fensterbild = @convention(c) (CGRect, UInt32, UInt32, UInt32) -> Unmanaged<CGImage>?
let fensterbild = dlsym(dlopen(nil, RTLD_NOW), "CGWindowListCreateImage").map { unsafeBitCast($0, to: Fensterbild.self) }
let sammler = """
window.__fehler = [];
addEventListener('error', (e) => window.__fehler.push(e.message || 'Datei fehlt: ' + (e.target?.src || e.target?.href)), true);
addEventListener('unhandledrejection', (e) => window.__fehler.push('Zusage: ' + (e.reason?.message ?? e.reason)));
"""

@MainActor final class Aufnahme: NSObject, WKNavigationDelegate {
  let name: String, skript: String, ordner: String, ansicht: WKWebView, fenster: NSWindow, fertig: () -> Void

  init(_ auftrag: String, skript: String, ordner: String, fertig: @escaping () -> Void) {
    let teil = auftrag.split(separator: ",", maxSplits: 3).map(String.init)
    let rahmen = NSRect(x: -6000, y: -6000, width: Double(teil[1])!, height: Double(teil[2])!)
    let einstellung = WKWebViewConfiguration()
    einstellung.websiteDataStore = .nonPersistent()
    einstellung.userContentController.addUserScript(WKUserScript(source: sammler, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    (name, self.skript, self.ordner, self.fertig) = (teil[0], skript, ordner, fertig)
    ansicht = WKWebView(frame: NSRect(origin: .zero, size: rahmen.size), configuration: einstellung)
    ansicht.setValue(false, forKey: "windowOcclusionDetectionEnabled")  // sonst gilt die Seite als verborgen und steht still
    fenster = NSWindow(contentRect: rahmen, styleMask: .borderless, backing: .buffered, defer: false)
    fenster.isReleasedWhenClosed = false
    fenster.contentView = ansicht
    super.init()
    ansicht.navigationDelegate = self
    fenster.orderBack(nil)
    ansicht.load(URLRequest(url: URL(string: teil[3])!, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 20))
  }

  func webView(_ w: WKWebView, didFinish n: WKNavigation!) { Task { await arbeite() } }
  func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) {
    print("\(name)\tlädt nicht: \(e.localizedDescription)")
    fertig()
  }

  func arbeite() async {
    try? await Task.sleep(for: .milliseconds(1200))
    do { print("\(name)\t\(try await ansicht.callAsyncJavaScript(skript, contentWorld: .page) as? String ?? "ohne Ergebnis")") } catch { print("\(name)\tSkript: \(error)") }
    if ordner != "-", let bild = fensterbild?(.null, 8, UInt32(fenster.windowNumber), 9)?.takeRetainedValue() {
      try? NSBitmapImageRep(cgImage: bild).representation(using: .png, properties: [:])?.write(to: URL(fileURLWithPath: ordner).appendingPathComponent("\(name).png"))
    }
    fertig()
  }
}

@MainActor var alle: [Aufnahme] = []
@MainActor var offen = 0
@MainActor func starte() {
  let a = CommandLine.arguments
  let skript = try! String(contentsOfFile: a[1], encoding: .utf8)
  NSApplication.shared.setActivationPolicy(.prohibited)
  offen = a.count - 3
  for auftrag in a[3...] { alle.append(Aufnahme(auftrag, skript: skript, ordner: a[2]) { offen -= 1; if offen == 0 { exit(0) } }) }
  Task { try? await Task.sleep(for: .seconds(40)); print("Zeit abgelaufen, offen: \(offen)"); exit(1) }
  NSApplication.shared.run()
}
MainActor.assumeIsolated { starte() }
