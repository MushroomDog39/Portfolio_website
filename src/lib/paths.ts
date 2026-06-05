const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export const withBasePath = (path: string) => {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}` || "/";
};

export const stripBasePath = (path: string) => {
  if (basePath && path.startsWith(basePath)) {
    return path.slice(basePath.length) || "/";
  }
  return path || "/";
};

