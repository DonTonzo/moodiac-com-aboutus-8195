// Tools we suggest. Add `referral` once a referral URL is confirmed; the card then
// links there with rel="sponsored" and shows the referral note.
export type Tool = {
  name: string;
  url: string;
  logo: string;
  what: string;
  price: 'Free' | 'Free plan' | 'Free trial' | 'Paid';
  users?: string;
  referral?: string;
};

export const toolbox: { group: string; tools: Tool[] }[] = [
  {
    group: 'Think & write',
    tools: [
      { name: 'ChatGPT', url: 'https://chatgpt.com/', logo: 'chatgpt.com', what: 'Ask, write, plan and analyse in plain words.', price: 'Free plan', users: '800M+ weekly users' },
      { name: 'Claude', url: 'https://claude.ai/', logo: 'claude.ai', what: 'Careful writing, long documents and clear reasoning.', price: 'Free plan' },
      { name: 'Gemini', url: 'https://gemini.google.com/', logo: 'gemini.google.com', what: 'Google’s assistant, built into Search, Gmail and Docs.', price: 'Free plan', users: '650M+ monthly users' },
      { name: 'Google AI Studio', url: 'https://aistudio.google.com/', logo: 'aistudio.google.com', what: 'Try Google’s newest models in the browser.', price: 'Free' },
    ],
  },
  {
    group: 'Build & design',
    tools: [
      { name: 'Codex', url: 'https://openai.com/codex/', logo: 'openai.com', what: 'OpenAI’s coding agent: writes, fixes and reviews code.', price: 'Free plan' },
      { name: 'OpenCode', url: 'https://opencode.ai/', logo: 'opencode.ai', what: 'Open-source coding agent for the terminal.', price: 'Free' },
      { name: 'Figma', url: 'https://www.figma.com/', logo: 'figma.com', what: 'Design screens and prototypes, together.', price: 'Free plan', users: '13M+ monthly users' },
      { name: 'Wix', url: 'https://www.wix.com/', logo: 'wix.com', what: 'Drag-and-drop websites with hosting included.', price: 'Free plan', users: '250M+ users' },
    ],
  },
  {
    group: 'Images & video',
    tools: [
      { name: 'Midjourney', url: 'https://www.midjourney.com/', logo: 'midjourney.com', what: 'Striking, artistic images from a few words.', price: 'Paid', users: '~20M community' },
      { name: 'Ideogram', url: 'https://ideogram.ai/', logo: 'ideogram.ai', what: 'Images with crisp, readable text: posters, logos, ads.', price: 'Free plan' },
      { name: 'Higgsfield', url: 'https://higgsfield.ai/', logo: 'higgsfield.ai', what: 'Cinematic AI video, images and voice in one place.', price: 'Free plan', users: '40M users' },
      { name: 'Kling AI', url: 'https://klingai.com/', logo: 'klingai.com', what: 'Realistic video from text or a single image.', price: 'Free plan', users: '12M+ monthly users', referral: 'https://kling.ai/h5-app/invitation?code=7BSTA7ZQQPVV' },
      { name: 'CapCut', url: 'https://www.capcut.com/', logo: 'capcut.com', what: 'Fast video editing for Reels, TikTok and Shorts.', price: 'Free plan' },
      { name: 'Adobe Creative Cloud', url: 'https://www.adobe.com/creativecloud.html', logo: 'adobe.com', what: 'Photoshop, Illustrator, Premiere and the rest of the pro suite.', price: 'Free trial' },
      { name: 'ArtCraft', url: 'https://getartcraft.com/', logo: 'getartcraft.com', what: 'Open-source AI studio: stage scenes in 2D and 3D, then render.', price: 'Free' },
    ],
  },
  {
    group: '3D & CGI',
    tools: [
      { name: 'Blender', url: 'https://www.blender.org/', logo: 'blender.org', what: 'Model, animate and render. Open source, forever free.', price: 'Free' },
      { name: 'Unreal Engine', url: 'https://www.unrealengine.com/', logo: 'unrealengine.com', what: 'Real-time 3D for film, games and visualisation.', price: 'Free' },
      { name: 'ComfyUI', url: 'https://www.comfy.org/', logo: 'comfy.org', what: 'Node-based AI image and video workflows, run locally.', price: 'Free' },
    ],
  },
];
