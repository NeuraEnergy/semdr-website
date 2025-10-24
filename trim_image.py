from PIL import Image
import sys

def trim_image(input_path, output_path, crop_top=8):
    """
    Trim the top of an image to improve composition
    
    Args:
        input_path: Path to input image
        output_path: Path to save trimmed image
        crop_top: Number of pixels to remove from top
    """
    try:
        # Open the image
        img = Image.open(input_path)
        
        # Get current dimensions
        width, height = img.size
        print(f'Original dimensions: {width}x{height}')
        
        # Trim from the top
        cropped = img.crop((0, crop_top, width, height))
        
        # Save the result
        cropped.save(output_path, 'PNG', optimize=True)
        print(f'Saved trimmed image to: {output_path}')
        print(f'New dimensions: {cropped.size[0]}x{cropped.size[1]}')
        print(f'Removed {crop_top} pixels from top')
        
        return True
    except Exception as e:
        print(f'Error: {e}')
        return False

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print('Usage: python trim_image.py <input_path> <output_path> [crop_pixels]')
        sys.exit(1)
    
    input_path = sys.argv[1]
    output_path = sys.argv[2]
    crop_top = int(sys.argv[3]) if len(sys.argv) > 3 else 8
    
    trim_image(input_path, output_path, crop_top)
