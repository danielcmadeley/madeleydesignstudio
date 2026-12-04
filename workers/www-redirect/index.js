// Sends www.madeleydesignstudio.com/* to the apex domain with a permanent
// redirect, keeping the path and query string.
export default {
  fetch(request) {
    const url = new URL(request.url)
    url.hostname = "madeleydesignstudio.com"
    url.protocol = "https:"
    url.port = ""
    return Response.redirect(url.toString(), 301)
  },
}
