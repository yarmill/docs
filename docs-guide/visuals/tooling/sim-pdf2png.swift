import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers
let a = CommandLine.arguments
let url = URL(fileURLWithPath: a[1]); let out = URL(fileURLWithPath: a[2]); let s = CGFloat(Double(a[3])!)
guard let doc = CGPDFDocument(url as CFURL), let page = doc.page(at: 1) else { fatalError("pdf") }
let box = page.getBoxRect(.mediaBox)
let w = Int((box.width * s).rounded()), h = Int((box.height * s).rounded())
let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
ctx.scaleBy(x: s, y: s); ctx.translateBy(x: -box.origin.x, y: -box.origin.y)
ctx.drawPDFPage(page)
let img = ctx.makeImage()!
let dest = CGImageDestinationCreateWithURL(out as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, img, nil); CGImageDestinationFinalize(dest)
print(a[2], w, h, box.width, box.height)
