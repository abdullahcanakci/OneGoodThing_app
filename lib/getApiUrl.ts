export default function getApiUrl(path: string) {
  path = path.startsWith('/') ? path.substring(1) : path

  if (__DEV__) {
    return `http://192.168.1.251:3000/${path}`
  }

  return `https://onegoodthing.vectrdigital.com/api/${path}`
}
