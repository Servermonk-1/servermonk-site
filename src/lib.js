const postImages = import.meta.glob('./assets/posts/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const projectImages = import.meta.glob('./assets/projects/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

export const postId = (url) => url.split('/status/')[1]
export const postImage = (url) =>
  Object.entries(postImages).find(([path]) => path.includes(`/${postId(url)}.`))?.[1]
export const projectImage = (file) => projectImages[`./assets/projects/${file}`]

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export const out = { target: '_blank', rel: 'noreferrer' }
