<script setup>
// 个人导航入口。新增链接只需在此处追加一项。
const links = [
  { text: "🚀 我的 GitHub", url: "https://github.com/CommitByRyan" },
  { text: "📝 我的技术博客", url: "https://commitbyryan.github.io" },
  { text: "🧩 Hive · 多 Agent 工作台", url: "https://github.com/CommitByRyan/Hive" },
  { text: "🎬 Vibe Motion · 通用动效模板", url: "https://github.com/CommitByRyan/vibe-motion-template" },
];

const profile = {
  name: "CommitByRyan",
  avatar: "https://avatars.githubusercontent.com/u/237901845?v=4",
  bio: "软件工程学生 | 未来奥迪A7车主 | 专注变现的全栈开发者",
};
</script>

<template>
  <div class="profile">
    <img :src="profile.avatar" :alt="`${profile.name}的头像`" />
    <h1>{{ profile.name }}</h1>
    <p>{{ profile.bio }}</p>
  </div>

  <div class="links">
    <a
      v-for="link in links"
      :key="link.text"
      :href="link.url"
      target="_blank"
      rel="noopener noreferrer"
      class="link-button"
    >
      {{ link.text }}
    </a>
  </div>
</template>
