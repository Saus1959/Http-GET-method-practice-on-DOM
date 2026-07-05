let allUsers = [];
const usersContainer = document.getElementById("usersContainer");

const getDataFromApi = () => {
  const endpoint = "https://dummyjson.com/users";
  fetch(endpoint)
    .then((res) => {
      if (res.status === 404) {
        document.body.innerHTML = `
        <div class="flex flex-col items-center justify-center py-20" style="font-family: 'Lato', sans-serif;">

            <h1 class="text-[#2c1a0e] font-bold mb-2" style="font-family: 'Cormorant Garamond', serif; font-size: 120px; line-height: 1;">
            404
            </h1>

             <p class="text-[#a07850] text-lg mb-1">page not found</p>
             <p class="text-[#c4a882] text-sm mb-8">the page you're looking for doesn't exist</p>

            <a href="./index.html" class="bg-[#fff9f2] border border-[#f0e0cc] hover:border-[#c49a6c] text-[#6b4f35] hover:text-[#2c1a0e] text-sm px-6 py-2.5 rounded-xl transition-colors duration-200">
                go back home
            </a>

        </div>`;
      } else {
        return res.json();
      }
    })
    .then((data) => {
      allUsers = data.users;
      showData(allUsers);
    });
};

const showData = (users) => {
  usersContainer.innerHTML = "";
  users.forEach((user) => {
    usersContainer.innerHTML += `<div
          class="bg-[#fff9f2] border-[3px] border-[#f0e0cc] rounded-2xl p-6 max-w-sm w-full"
          style="font-family: &quot;Lato&quot;, sans-serif"
        >
          <div
            class="flex items-center gap-4 mb-5 pb-5 border-b border-[#f0e0cc]"
          >
            <img
              src="${user.image}"
              alt="${user.firstName}"
              class="w-14 h-14 rounded-full border-2 border-[#f0e0cc]"
            />
            <div>
              <p
                class="text-[#2c1a0e] font-semibold text-base"
                style="font-family: &quot;Cormorant Garamond&quot;, serif"
              >
                ${user.firstName + " " + user.lastName}
              </p>
              <p class="text-[#a07850] text-sm">${"@" + user.username}</p>
              <span
                class="text-xs bg-[#fdf6ec] border border-[#f0e0cc] text-[#6b4f35] px-2 py-0.5 rounded-full"
                >${user.role}</span
              >
            </div>
          </div>

          <div class="flex flex-col gap-3 text-sm">
            <div class="flex justify-between">
              <span class="text-[#a07850]">age</span>
              <span class="text-[#2c1a0e]">${user.age} · born ${user.birthDate}</span>
            </div>

            <div class="flex justify-between">
              <span class="text-[#a07850]">gender</span>
              <span class="text-[#2c1a0e]">${user.gender}</span>
            </div>

            <div class="border-t border-[#f0e0cc]"></div>

            <div class="flex justify-between">
              <span class="text-[#a07850]">email</span>
              <span class="text-[#2c1a0e]">${user.email}</span>
            </div>

            <div class="flex justify-between">
              <span class="text-[#a07850]">phone</span>
              <span class="text-[#2c1a0e]">${user.phone}</span>
            </div>

            <div class="border-t border-[#f0e0cc]"></div>

            <div class="flex justify-between">
              <span class="text-[#a07850]">company</span>
              <span class="text-[#2c1a0e] text-right"
                >${user.company.name}</span
              >
            </div>

            <div class="flex justify-between">
              <span class="text-[#a07850]">role</span>
              <span class="text-[#2c1a0e]">${user.company.title}</span>
            </div>

            <div class="flex justify-between">
              <span class="text-[#a07850]">university</span>
              <span class="text-[#2c1a0e] text-right"
                >${user.university}</span
              >
            </div>

            <div class="border-t border-[#f0e0cc]"></div>

            <div class="flex justify-between">
              <span class="text-[#a07850]">address</span>
              <span class="text-[#2c1a0e] text-right"
                >${user.address.address}, ${user.address.city}, ${user.address.stateCode} ${user.address.postalCode}</span
              >
            </div>

            <div class="flex justify-between">
              <span class="text-[#a07850]">blood group</span>
              <span class="text-[#2c1a0e]">${user.address.bloodGroup}</span>
            </div>
          </div>
        </div>`;
  });
};

getDataFromApi();

const inputSearch = document.getElementById("inputSearch");

inputSearch.addEventListener("input", (event) => {
  const filteredUsers = allUsers.filter((u) =>
    u.firstName.toLowerCase().includes(event.target.value.toLowerCase()),
  );

  if (filteredUsers.length > 0) {
    showData(filteredUsers);
  } else {
    usersContainer.innerHTML = "<h2>This data is not found</h2>";
  }
});
