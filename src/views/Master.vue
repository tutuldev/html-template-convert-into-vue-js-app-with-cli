<template>
  	<!--================ Start Header Area =================-->
	<header-section></header-section>
	<!--================ End Header Area =================-->
	<router-view></router-view>

	<!--================ Start Newsletter Area =================-->
	<later-section></later-section>
	<!--================ End Newsletter Area =================-->

	<!--================Footer Area =================-->
		<footer-section></footer-section>
	<!--================End Footer Area =================-->
</template>

<script>
import HeaderSection from '@/components/frontend/Header.vue'
import FooterSection from '@/components/frontend/Footer.vue'
import LaterSection from '@/components/frontend/Newsletter.vue'
export default {
  components: { HeaderSection,FooterSection, LaterSection },
    name: "Master",
}
</script>

<style scoped  >

</style>