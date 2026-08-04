"""
Remove watermarks - final version with corrected coordinates.
"""
import cv2
import numpy as np

def remove_watermark(img_path, output_path, mask_boxes, inpaint_radius=12):
    img = cv2.imread(img_path)
    if img is None:
        print(f"  ERROR: Could not load {img_path}")
        return
    
    h, w = img.shape[:2]
    print(f"  Image: {w}x{h}")
    
    mask = np.zeros((h, w), dtype=np.uint8)
    
    for box in mask_boxes:
        left, top, right, bottom = box
        print(f"  Masking: ({left},{top}) to ({right},{bottom})")
        mask[top:bottom, left:right] = 255
    
    result = cv2.inpaint(img, mask, inpaint_radius, cv2.INPAINT_NS)
    
    cv2.imwrite(output_path, result, [cv2.IMWRITE_JPEG_QUALITY, 95])
    print(f"  Saved: {output_path}")


# IMAGE 1: Chowder Stare (1200x711)
# From debug image: watermark @maddiesays3 is at ~y=553-585, x=185-435
print("Processing STARE image...")
remove_watermark(
    r'c:\Users\naben\Downloads\HF3qe6zasAIptSm.jpg',
    r'c:\Users\naben\Downloads\Perfecplan\carousel_exports\chowder_stare.jpg',
    [
        (180, 548, 440, 590),  # @maddiesays3 - CORRECTED position
    ],
    inpaint_radius=15
)


# IMAGE 2: Chowder Smiling (2650x1568)  
# Scale from stare: x * 2.208, y * 2.206
# Stare watermark: (180,548)-(440,590) => Smile: (397,1209)-(971,1301)
# Star sparkle: bottom-right corner
print("\nProcessing SMILING image...")
remove_watermark(
    r'c:\Users\naben\Downloads\Gemini_Generated_Image_sds1lmsds1lmsds1.png',
    r'c:\Users\naben\Downloads\Perfecplan\carousel_exports\chowder_smiling.jpg',
    [
        (390, 1195, 985, 1315),   # @maddiesays3 - scaled from stare
        (2490, 1400, 2650, 1568), # star sparkle bottom-right
    ],
    inpaint_radius=18
)

print("\nDone!")
