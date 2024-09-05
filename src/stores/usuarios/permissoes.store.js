import { ref } from "vue";
import { defineStore } from "pinia";
import { api } from "boot/axios";
import { NotifyError } from "boot/Notify";

export const usePermissions = defineStore("permissions", () => {
  const { URLS } = api.defaults;
  const permissions = ref([]);

  function setPermissions(permissions) {
    permissions.value = permissions;
  }

  async function getAllPermissions(limit, offset) {
    try {
      const res = await api.get(`${URLS.permissoes}?limit=${limit}&offset=${offset}`);

      setPermissions(res.data.results);

      return res.data;
    } catch (error) {
      NotifyError("Erro ao buscar permissões");
    }
  }

  return {
    permissions,
    setPermissions,
    getAllPermissions,
  };
})
