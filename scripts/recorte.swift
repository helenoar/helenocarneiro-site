// Recorta pessoas de uma foto com o Vision do macOS e salva uma mascara PNG por pessoa (branco = pessoa).
import Foundation
import Vision
import CoreImage
import AppKit
let args = CommandLine.arguments
let inURL = URL(fileURLWithPath: args[1]); let outBase = args[2]
let handler = VNImageRequestHandler(url: inURL)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let obs = req.results?.first else { print("nenhuma pessoa"); exit(0) }
let ctx = CIContext()
print("instancias:", obs.allInstances.count)
for inst in obs.allInstances {
  let buf = try obs.generateScaledMaskForImage(forInstances: IndexSet(integer: inst), from: handler)
  let ci = CIImage(cvPixelBuffer: buf)
  let cg = ctx.createCGImage(ci, from: ci.extent)!
  let rep = NSBitmapImageRep(cgImage: cg)
  let data = rep.representation(using: .png, properties: [:])!
  try data.write(to: URL(fileURLWithPath: "\(outBase)-\(inst).png"))
  print("mascara", inst, cg.width, cg.height)
}
