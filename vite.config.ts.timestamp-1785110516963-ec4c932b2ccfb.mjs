// vite.config.ts
import { defineConfig } from "file:///C:/Users/fishf/Desktop/Software%20Dev/personal/simple-video/node_modules/vite/dist/node/index.js";
import solid from "file:///C:/Users/fishf/Desktop/Software%20Dev/personal/simple-video/node_modules/vite-plugin-solid/dist/esm/index.mjs";
var vite_config_default = defineConfig({
  base: "/anime",
  plugins: [solid()],
  server: {
    proxy: {
      "/api": {
        target: "https://api.allanime.day",
        changeOrigin: true,
        headers: {
          Referer: "https://youtu-chan.com",
          Origin: "https://youtu-chan.com",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0"
        }
      },
      "/allanime": {
        target: "https://allanime.day",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/allanime/, ""),
        headers: {
          Referer: "https://allmanga.to",
          Origin: "https://allmanga.to",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0"
        }
      },
      "/fast4speed": {
        target: "https://tools.fast4speed.rsvp",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/fast4speed/, ""),
        headers: {
          Referer: "https://allanime.to",
          Origin: "https://allanime.to",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0"
        }
      },
      "/wixmp": {
        target: "https://repackager.wixmp.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/wixmp/, ""),
        headers: {
          Referer: "https://allmanga.to",
          Origin: "https://allmanga.to",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0"
        }
      },
      "/wixstatic": {
        target: "https://video.wixstatic.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/wixstatic/, ""),
        headers: {
          Referer: "https://allmanga.to",
          Origin: "https://allmanga.to",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0"
        }
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxmaXNoZlxcXFxEZXNrdG9wXFxcXFNvZnR3YXJlIERldlxcXFxwZXJzb25hbFxcXFxzaW1wbGUtdmlkZW9cIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXGZpc2hmXFxcXERlc2t0b3BcXFxcU29mdHdhcmUgRGV2XFxcXHBlcnNvbmFsXFxcXHNpbXBsZS12aWRlb1xcXFx2aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvZmlzaGYvRGVza3RvcC9Tb2Z0d2FyZSUyMERldi9wZXJzb25hbC9zaW1wbGUtdmlkZW8vdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tIFwidml0ZVwiO1xuaW1wb3J0IHNvbGlkIGZyb20gXCJ2aXRlLXBsdWdpbi1zb2xpZFwiO1xuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICBiYXNlOiBcIi9hbmltZVwiLFxuICBwbHVnaW5zOiBbc29saWQoKV0sXG4gIHNlcnZlcjoge1xuICAgIHByb3h5OiB7XG4gICAgICBcIi9hcGlcIjoge1xuICAgICAgICB0YXJnZXQ6IFwiaHR0cHM6Ly9hcGkuYWxsYW5pbWUuZGF5XCIsXG4gICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIFJlZmVyZXI6IFwiaHR0cHM6Ly95b3V0dS1jaGFuLmNvbVwiLFxuICAgICAgICAgIE9yaWdpbjogXCJodHRwczovL3lvdXR1LWNoYW4uY29tXCIsXG4gICAgICAgICAgXCJVc2VyLUFnZW50XCI6XG4gICAgICAgICAgICBcIk1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjEwOS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzEyMS4wXCIsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgXCIvYWxsYW5pbWVcIjoge1xuICAgICAgICB0YXJnZXQ6IFwiaHR0cHM6Ly9hbGxhbmltZS5kYXlcIixcbiAgICAgICAgY2hhbmdlT3JpZ2luOiB0cnVlLFxuICAgICAgICByZXdyaXRlOiAocGF0aCkgPT4gcGF0aC5yZXBsYWNlKC9eXFwvYWxsYW5pbWUvLCBcIlwiKSxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIFJlZmVyZXI6IFwiaHR0cHM6Ly9hbGxtYW5nYS50b1wiLFxuICAgICAgICAgIE9yaWdpbjogXCJodHRwczovL2FsbG1hbmdhLnRvXCIsXG4gICAgICAgICAgXCJVc2VyLUFnZW50XCI6XG4gICAgICAgICAgICBcIk1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjEwOS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzEyMS4wXCIsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgXCIvZmFzdDRzcGVlZFwiOiB7XG4gICAgICAgIHRhcmdldDogXCJodHRwczovL3Rvb2xzLmZhc3Q0c3BlZWQucnN2cFwiLFxuICAgICAgICBjaGFuZ2VPcmlnaW46IHRydWUsXG4gICAgICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC9mYXN0NHNwZWVkLywgXCJcIiksXG4gICAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgICBSZWZlcmVyOiBcImh0dHBzOi8vYWxsYW5pbWUudG9cIixcbiAgICAgICAgICBPcmlnaW46IFwiaHR0cHM6Ly9hbGxhbmltZS50b1wiLFxuICAgICAgICAgIFwiVXNlci1BZ2VudFwiOlxuICAgICAgICAgICAgXCJNb3ppbGxhLzUuMCAoV2luZG93cyBOVCAxMC4wOyBXaW42NDsgeDY0OyBydjoxMDkuMCkgR2Vja28vMjAxMDAxMDEgRmlyZWZveC8xMjEuMFwiLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIFwiL3dpeG1wXCI6IHtcbiAgICAgICAgdGFyZ2V0OiBcImh0dHBzOi8vcmVwYWNrYWdlci53aXhtcC5jb21cIixcbiAgICAgICAgY2hhbmdlT3JpZ2luOiB0cnVlLFxuICAgICAgICByZXdyaXRlOiAocGF0aCkgPT4gcGF0aC5yZXBsYWNlKC9eXFwvd2l4bXAvLCBcIlwiKSxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIFJlZmVyZXI6IFwiaHR0cHM6Ly9hbGxtYW5nYS50b1wiLFxuICAgICAgICAgIE9yaWdpbjogXCJodHRwczovL2FsbG1hbmdhLnRvXCIsXG4gICAgICAgICAgXCJVc2VyLUFnZW50XCI6XG4gICAgICAgICAgICBcIk1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjEwOS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzEyMS4wXCIsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgXCIvd2l4c3RhdGljXCI6IHtcbiAgICAgICAgdGFyZ2V0OiBcImh0dHBzOi8vdmlkZW8ud2l4c3RhdGljLmNvbVwiLFxuICAgICAgICBjaGFuZ2VPcmlnaW46IHRydWUsXG4gICAgICAgIHJld3JpdGU6IChwYXRoKSA9PiBwYXRoLnJlcGxhY2UoL15cXC93aXhzdGF0aWMvLCBcIlwiKSxcbiAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgIFJlZmVyZXI6IFwiaHR0cHM6Ly9hbGxtYW5nYS50b1wiLFxuICAgICAgICAgIE9yaWdpbjogXCJodHRwczovL2FsbG1hbmdhLnRvXCIsXG4gICAgICAgICAgXCJVc2VyLUFnZW50XCI6XG4gICAgICAgICAgICBcIk1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjEwOS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzEyMS4wXCIsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0sXG4gIH0sXG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBNlcsU0FBUyxvQkFBb0I7QUFDMVksT0FBTyxXQUFXO0FBRWxCLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLE1BQU07QUFBQSxFQUNOLFNBQVMsQ0FBQyxNQUFNLENBQUM7QUFBQSxFQUNqQixRQUFRO0FBQUEsSUFDTixPQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsUUFDTixRQUFRO0FBQUEsUUFDUixjQUFjO0FBQUEsUUFDZCxTQUFTO0FBQUEsVUFDUCxTQUFTO0FBQUEsVUFDVCxRQUFRO0FBQUEsVUFDUixjQUNFO0FBQUEsUUFDSjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGFBQWE7QUFBQSxRQUNYLFFBQVE7QUFBQSxRQUNSLGNBQWM7QUFBQSxRQUNkLFNBQVMsQ0FBQyxTQUFTLEtBQUssUUFBUSxlQUFlLEVBQUU7QUFBQSxRQUNqRCxTQUFTO0FBQUEsVUFDUCxTQUFTO0FBQUEsVUFDVCxRQUFRO0FBQUEsVUFDUixjQUNFO0FBQUEsUUFDSjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGVBQWU7QUFBQSxRQUNiLFFBQVE7QUFBQSxRQUNSLGNBQWM7QUFBQSxRQUNkLFNBQVMsQ0FBQyxTQUFTLEtBQUssUUFBUSxpQkFBaUIsRUFBRTtBQUFBLFFBQ25ELFNBQVM7QUFBQSxVQUNQLFNBQVM7QUFBQSxVQUNULFFBQVE7QUFBQSxVQUNSLGNBQ0U7QUFBQSxRQUNKO0FBQUEsTUFDRjtBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsUUFBUTtBQUFBLFFBQ1IsY0FBYztBQUFBLFFBQ2QsU0FBUyxDQUFDLFNBQVMsS0FBSyxRQUFRLFlBQVksRUFBRTtBQUFBLFFBQzlDLFNBQVM7QUFBQSxVQUNQLFNBQVM7QUFBQSxVQUNULFFBQVE7QUFBQSxVQUNSLGNBQ0U7QUFBQSxRQUNKO0FBQUEsTUFDRjtBQUFBLE1BQ0EsY0FBYztBQUFBLFFBQ1osUUFBUTtBQUFBLFFBQ1IsY0FBYztBQUFBLFFBQ2QsU0FBUyxDQUFDLFNBQVMsS0FBSyxRQUFRLGdCQUFnQixFQUFFO0FBQUEsUUFDbEQsU0FBUztBQUFBLFVBQ1AsU0FBUztBQUFBLFVBQ1QsUUFBUTtBQUFBLFVBQ1IsY0FDRTtBQUFBLFFBQ0o7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
