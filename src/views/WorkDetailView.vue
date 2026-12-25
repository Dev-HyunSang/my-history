<template>
  <div class="max-w-3xl mx-auto px-6 py-12">
    <router-link
      to="/"
      class="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
    >
      {{ t('work.back') }}
    </router-link>

    <header class="mt-6 mb-8">
      <h1 class="text-3xl font-bold mb-1">{{ t(`${base}.name`) }}</h1>
      <p v-if="$te(`${base}.position`)" class="text-lg text-gray-700 dark:text-gray-300">{{ t(`${base}.position`) }}</p>
      <p v-if="$te(`${base}.host`)" class="text-lg text-gray-700 dark:text-gray-300">{{ t(`${base}.host`) }}</p>
      <p v-if="$te(`${base}.period`)" class="text-sm text-gray-600 dark:text-gray-400">{{ t(`${base}.period`) }}</p>
      <p v-if="$te(`${base}.email`)" class="text-sm text-gray-600 dark:text-gray-400">{{ t('profile.email') }} - <template v-if="$te(`${base}.emailExpired`)">{{ t(`${base}.email`) }} {{ t(`${base}.emailExpired`) }}</template><template v-else><template v-for="(mail, i) in t(`${base}.email`).split(' & ')" :key="mail"><template v-if="i"> & </template><a :href="`mailto:${mail}`" class="underline hover:opacity-70">{{ mail }}</a></template></template></p>
    </header>

    <p v-if="$te(`${base}.description`)" class="mb-4">{{ t(`${base}.description`) }}</p>
    <p v-if="$te(`${base}.stack`)" class="mb-4 text-sm text-gray-600 dark:text-gray-400">{{ t(`${base}.stack`) }}</p>
    <p v-if="$te(`${base}.github`) || $te(`${base}.blog`)" class="mb-6 flex gap-4 text-sm">
      <a v-if="$te(`${base}.github`)" :href="t(`${base}.github`)" target="_blank" rel="noopener noreferrer" class="underline hover:opacity-70">{{ t('profile.github') }}</a>
      <a v-if="$te(`${base}.blog`)" :href="t(`${base}.blog`)" target="_blank" rel="noopener noreferrer" class="underline hover:opacity-70">{{ t('profile.blog') }}</a>
    </p>

    <ul class="list-disc pl-5 space-y-3">
      <li v-for="(detail, index) in details" :key="index">{{ detail }}</li>
    </ul>

    <div v-if="landscapes.length" class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
      <img v-for="src in landscapes" :key="src" :src="src" :alt="t(`${base}.name`)" class="w-full aspect-[3/2] object-cover rounded-lg" />
    </div>
    <div v-if="portraits.length" class="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
      <img v-for="src in portraits" :key="src" :src="src" :alt="t(`${base}.name`)" class="w-full rounded-lg" />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue } from 'vue-class-component';

// 상세 페이지에서만 보여줄 사진. 파일은 public/images/ 아래에 두고 경로를 적는다.
// 예) 'work.army': ['/images/work/army/1.jpg', '/images/work/army/2.jpg'],
const IMAGES: Record<string, string[]> = {
  'experience.pycon_korea': ['/images/pycon/1.JPG', '/images/pycon/2.JPG'],
  'experience.cce2025': ['/images/cce2025/1.jpg', '/images/cce2025/2.jpg'],
  'experience.gdg-golang-korea': ['/images/gdg-golang-korea/1.jpg', '/images/gdg-golang-korea/2.JPG', '/images/gdg-golang-korea/3.JPG', '/images/gdg-golang-korea/4.JPG', '/images/gdg-golang-korea/5.JPG', '/images/gdg-golang-korea/6.jpg', '/images/gdg-golang-korea/7.jpg'],
};

// work / experience / projects 상세 페이지 공용 (/:section/:id)
export default class WorkDetailView extends Vue {
  get base(): string {
    return `${this.$route.params.section}.${this.$route.params.id}`;
  }

  get t() {
    return this.$t.bind(this);
  }

  // 사진 경로 → 세로 여부. 로드된 사진만 들어가므로 로드 전에는 표시되지 않음
  isPortrait: Record<string, boolean> = {};

  get images(): string[] {
    return IMAGES[this.base] || [];
  }

  get landscapes(): string[] {
    return this.images.filter((src) => this.isPortrait[src] === false);
  }

  get portraits(): string[] {
    return this.images.filter((src) => this.isPortrait[src] === true);
  }

  created(): void {
    // ponytail: 실제 크기로 판별(EXIF 회전 반영). 사진이 많아지면 IMAGES에 방향을 직접 적는 방식으로
    this.$watch(() => this.images, (images: string[]) => {
      images.forEach((src) => {
        const img = new Image();
        img.onload = () => { this.isPortrait[src] = img.naturalHeight > img.naturalWidth; };
        img.src = src;
      });
    }, { immediate: true });
  }

  get details(): string[] {
    const messages = this.$tm(`${this.base}.details`) as unknown;
    return Array.isArray(messages) ? messages.map((message) => this.$rt(message)) : [];
  }
}
</script>
