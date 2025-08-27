export const getHost = () => {
    const domain = "sc.segurosdelascalifornias.com";
    if (domain === "localhost") {
      return (`http://${domain}:8000/`)
    } else {
      return (`https://${domain}/`)
    }
  }