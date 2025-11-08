
import { RepairType } from './types';

export const REPAIR_PROMPTS: Record<RepairType, string> = {
  [RepairType.AUTO_REPAIR]: 'Restore this photo. Fix any blurriness, cracks, scratches, and fading. Enhance the details and sharpness.',
  [RepairType.COLORIZE]: 'Colorize this black and white photo with realistic and vibrant colors. Retain all original details and enhance sharpness.',
  [RepairType.FACE_CLARITY]: 'Focus on the faces in this photo. Enhance and sharpen them significantly. Improve clarity and detail, making the facial features crisp and distinct while keeping the rest of the image natural.',
  [RepairType.DETAIL_RECOVERY]: 'Enhance the overall sharpness and recover lost details in this photo. Make the image clearer and more defined without altering the content.',
  [RepairType.ONE_TAP_MAGIC]: 'Fully restore and enhance this photograph. Fix all damage including cracks, scratches, and fading. If it is black and white, colorize it with realistic colors. Sharpen faces and recover fine details throughout the image to make it look like a high-quality modern photograph.',
};
