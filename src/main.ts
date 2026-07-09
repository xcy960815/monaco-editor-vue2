import Vue from 'vue';
import App from './App.vue';
import MonacoEditorVue2 from './components';

import './style.css';

Vue.config.productionTip = false;
Vue.use(MonacoEditorVue2);

new Vue({
  render: (h) => h(App),
}).$mount('#app');
