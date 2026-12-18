(() => {
  "use strict";
  const root = document.getElementById("music");
  if (!root) return;
  const find = name => root.querySelector(".nw-ost-" + name);
  const audio = root.querySelector("#ostAudio");
  const seek = find("seek");
  const list = find("list");
  const label = find("label").querySelector("img");
  const status = find("status");
  const elapsed = find("elapsed");
  const total = find("total");
  const sides = [...root.querySelectorAll("[data-face]")];
  const toggle = find("switch");
  const stage = find("stage");

  const sleeve = find("sleeve");
  const preview = find("preview");
  const artwork = preview.querySelector("img");
  const save = preview.querySelector("a");
  const flips = root.querySelectorAll(".nw-ost-flip");
  let english = false;

  function showCover() {
    const path = "assets/img/ost-" + (english ? "en" : "zh") + ".png";
    save.href = path;
    artwork.alt = sleeve.querySelectorAll("img")[Number(english)].alt;
    artwork.src = path;
  }
  function flipCover() {
    english = !english;
    sleeve.classList.toggle("english", english);
    sleeve.setAttribute("aria-label", english ? "英文封面，翻至中文" : "中文封面，翻至英文");
    flips.forEach(button => button.textContent = english ? "翻至中文" : "翻至英文");
    if (preview.open) showCover();
  }
  flips.forEach(button => button.addEventListener("click", flipCover));
  find("expand").addEventListener("click", () => {
    showCover();
    preview.showModal();
  });
  find("close").addEventListener("click", () => preview.close());
  preview.addEventListener("click", event => {
    if (event.target === preview) preview.close();
  });

  for (const surface of [sleeve, artwork]) {
    let start, swiped;
    surface.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      start = event;
      swiped = false;
      surface.setPointerCapture(event.pointerId);
    });
    surface.addEventListener("pointercancel", () => start = null);
    surface.addEventListener("pointerup", event => {
      if (start?.pointerId !== event.pointerId) return;
      const dx = Math.abs(event.clientX - start.clientX);
      const dy = Math.abs(event.clientY - start.clientY);
      start = null;
      swiped = dx > 32 && dx > dy * 1.4;
      if (swiped) flipCover();
    });
    surface.addEventListener("click", event => {
      if (surface === sleeve && (!swiped || !event.detail)) flipCover();
    });
  }

  const repeat = find("repeat");
  const pad = number => String(number).padStart(2, "0");
  const time = seconds => Math.floor(seconds / 60) + ":" + pad(Math.floor(seconds % 60));
  // Chinese cue names, original titles, audio paths, label artwork and rounded lengths
  // are from the local soundtrack. Metadata replaces the fallback duration on load.
  const tracks = [
    ["圣诞末班车", "The Last Christmas Train", "christmas-last-train", "01", 165],
    ["午夜北窗邮车", "Midnight Mail", "midnight-mail", "03", 240],
    ["留灯巷", "Leave a Light", "leave-a-light", "03", 110],
    ["三声敲门暗号", "Knock Three Times", "knock-three-times", "01", 150],
    ["北星台", "North Star", "north-star", "05", 123],
    ["午夜零点", "12:00 AM", "12-00-am", "05", 149],
    ["最后一封信", "The Last Letter", "the-last-letter", "03", 96],
    ["静静看雪", "Stay Until Snowfall", "stay-until-snowfall", "05", 113],
    ["雪夜铁轨", "Railway Ambience", "railway-ambience", "01", 105],
    ["圣诞风铃", "Christmas Bell Motif", "christmas-bell-motif", "03", 105]
  ].map(([cn, en, slug, cover, length], index) => ({
    cn, en, length, index,
    number:pad(index + 1),
    cover:"assets/img/album-" + cover + ".webp",
    url:"assets/audio/" + pad(index + 1) + "-" + slug + ".mp3"
  }));

  let current = 0;
  let face = 0;
  let requestedTime = null;
  let loading = false;

  // Four frequency bands per quarter second, packed as two bytes.
  // Extracted from the ten local MP3s to avoid live FFT costs and file:// CORS.
  const meters = [
  "OcQIQQpgCEAGtASAROYDUDnDCEEHUgZAKMgGcQRAAzBJ5wlUCYUHZAuGClQ4+QaDJsUFcglgBzAVswRiBDADMEboBJQJUgciOGkENUPpBHU35QeFCnUJYypYCEMn1QWhOdUJkwh0B2IIdQdSBJIDcDx1CkEIMAYQCTMHFAUGBKn86cvoi/lq6GfYZudc+Vrn29i513rneuhn11bqSrlJzOzJ6rqM2nrLXMxazFu7Wsu7ybrZq8qZutzIusec2ovI/NnLyIzbatlo6mfpaulp2dzZu+qq6VvZXNhayEjJRrrL2arZi+qK6lrZSco+6xzZ28nayYraidns2brYadh62Pv6y/uL/WruaP136v35zPjc2LrYe+p82mrZWtmMyrzL7Nntq4vLjbxs213KvZ+rv7z6u+q86prq+trL64zqjNr92b35e+qc653ra+n62srazNmr2ovZe8lqy1nMO9o62e3a2qqay5urm8uJu3zMarv628qpeqmamcu5qrmZiIhkynqKeZypfstPy12oW4tumtyLnXqfm5+bjquLiXxqjYrNepx4rYmOm466Xplce2+Ky3u6icyJzJnMp8uGyoarZKqam3iriJ2ajrp8iHyLfprtet2bvpqdiKyHzJiNem+a7nuNeY2IfYh+qo2rjqp+qnyXapZreUp6TIo7eUtoSVaqmraLKZwIzwvfCr4JrAi+vJyNvk6/Da4riBqKDb07vIybKnoMjA+/D78Nnbtre52rnHy9TL9MnbuZm5yMil+tzHqbio+sj76Pvo2Le2iLnMuKq7ybioycfIltu4t7fZvMipuIjalMu127TKpLmRuIfZgrdjtWSlRcl0tlSnQ4U8lTmTCIc4dxdmJUUOpyyVDLh5plzIe7hvza7czN7N7+/v3t7Kz8nP2L/Zv96e3r/evt6/yr/Kr9nc2dvXy8rc3KvKqdjJ58vmzObL3K3Ku+zKy8u6y7nbz9vM2qjaudrPysy6t9zIvMnM2ry/utvM3tzczOjcttvZ3sru3d67/sztu967z8ne2t7bztze293Ozbmojdq86a3Nq87P7s3+3+7O7brf1u/m3+juzu7d/t7uze6538fvx/237MbMuNy87srNuN3p7Pnt993b79ruzN26vKre2d3K2rrr3O233N+8urqZzMfct+3H7L7cyuy/3b7d2uzI7OntyN3Uzcnd7t2+zZndyNzI3dftzty7y7/rzNms67v7z93d7d/f38/u3u3u2+7p3vbv6O/b3uuu3s7s7sr+6/3p3+nt197a783t7P3b/fz9+/35/efOuv7M7trt2P3a/tjN1rus2rru3v7q+/r9+f35//n+3N7r3u3t6/7r/fv8+uzb7M7u3O/v7bzuyP3J/dnO2N3m3cjt3+/L7urf7+7u7dzu6f7r7v3P67/az+rP99/n3+ze3L7evtzNyt3rzum+yc3Izvq97s38rtud/M3rzvnN/d3rzd3O7Z7avfnN/L3qndq++pz8ruqsus7JztvO687dzezO7838zNi++t3ozsq8z83q/ezP2q64v7jOt87H3rS+tb21vsW8tsymu5erl6p2d2d1U6xgiTBoUEcAOnAoIStAKAK4YKZAmGB2IKtQiECWMHEDyICmYJVAhBHNkLpxp3CVPMhYpTWWNYcFp1SFJHMTUwJEAUYgRABCADALkgi3JpUFhARiA1ACQAJAAkABMAEwACAAEAAQABAAEAAgACAAMAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "CUMHZQVQA6UEgwRgBFEDOQIVAgEDSQIXLZkMlwqFCccJlgeEB6UHeAZkBpQGhAV0LZgKmQiTF8gGpQSDFWQGWgNGBCMEZAMyLYkLtwqTJ9gHlgWFBE0GewZoBpYItwipG/oLmgmZC6oLrQq6KNoIiQl4CYgJyAfIiOh5vWucWrlbqTmZObkZiwlqCZYXpgmVPN0LvgqrC3kLvQrLKc4JmgmJCIkKnQmrK94LvQqqDZoLugm4CcoJygq4CdcJlwmGG/kLigyGHHkKvQmcJ+8Kiwh5BtgIrQmrmd55vlu9SpkqmRuJLZsriSloGHcYdjjqHL8LmQqYHJkMjQt8Gc8IiwZ4Br0GvQerPO8MqQupG90LmwtqCdgJrQirB64HrgiPLI8LfAx4DXsMugjKB7oIuwi7CMoGrgiced1qqlqZW7pKq0uaO74LmwmrB4kJmSl6i92LmmyKbIlcviu8Gs0aqymaNtk3mBl5LOkMuAuoC5kMqQ2aDakNmwz8CcoK2wjczO2quqy5ramtua7LrNu9u626aodeqF2o3LvMmL65rsquyp7JnrqOuo/Mf7t9umu5/Kmsmoyqftx+3G7cbuxuq22qXIldqU26zLi9qJ25jct+y37Kf9x+y367ffxsymu4y9q7uo24j8t/237bbNptu2/dbtxsqlyr7JqtmYyqfrx+vH7Mfqtuq2/Mb8xvy2673InKiL2Hrcueu52qnbmOyo/rfZp9mX673am9un7bntyO7Y3tfu1+3G3bXd1N2zmq2a7am7yavruurJ+8n8uevJ6rmpyMu42726nMqr67vs2u3Z7NjMuMq43d3MvM27zK2667q53MnZiNqX3Lbutu7W/sb+xt3Gzb3Mrcusy5udiqqKyYjayPzH/9jbl9zHy6+56ru43Li5iLqmzMfd1u7X7sa7pezVu72p3LvL7bnu2f7Z/snL2Lq43sjct83nzMzKmcm467fs1+3X7dbs1uvGy8bbttqm67zNmLypu6e5hqmVmYOnwqmQmKOocYiAqI7evdq8y7vMu+zK3frruuzr7Nve+9/v7t6+zMva7Pvs+v75/f3Mur3a3e3s3O3c7d++273a3erMyLzWvvne6c75zejf6s7fzd7dvLzMvbuvy766vL2fu73qzvqf2c36zf/O2q3Zz+jKud3W3vfv2O747tbv9+7v3e2+zN3L/uq8ysvK3N3Pyd7pvuntyO7Zze29yr3Z3dru6d3qzvnN6t36zdnd2dzP3M3rydzJ3Mm+yey4ys27uMrIy9ncydzJ28TKoKmgh4F4gGlwWGBoUFagZXBVQGagVoLZkMmAuWCscKpgqFCLYJpwiFCKYIhghlHZcLqQmmGNgHlgWWBXUIeQZYBHUGlgVlHJkLuAmVGLgIpweWCYwGiwuaqIepqdup7tqdqoyai6p9643bfup7qnyYfql82m3a7tnM6r65rJqsiauJmpqaeXl42onIh7dl/euN6Yzai7qL623Kb+xtunu5bIps2m7b7v2/2366naqbqZuInaqJmWqI7Ji8d5x37cmbmIyGi6p8633bf/19uouIaphr6l3L7f3N27/KrLqsqauInJqbmXmH2nnKmbn7+uuqqXqXjJmK6mjKafxo23ipb+te617J//yPqX2njOyNuGt3e9l86m/a/9qd+3v/3P6cqp2bjJuMi4mae6t6i3mLfppsu2jZ6PrJ2bu5q6qqmZqan+yNumqq2pnIibqZ7dq7qZyYnKuN3H67jfyMuYq5jtp8mXuZ/uu9yn2WnJmtq56bjquNm2z868ur25nb69yquayovbq9ur7LrMu9u726e5hemf2r7LrMiL25rsuuyp7J3bqNqn/Mf7t9umu5/JmsmIyqftx+3G7cbuxuq22qXJldqv673bitqJ65jsuOyn7a3st9u327fPx8ymu37Nm6uI24f8t/3H7bbNptu2/dbtxrqvyb/JqtmY2qf8x/zH7M3ptuqm/Mb8xvy3677InLd6yHrbueu52qjbmOyo/rfYp8mf687Ki9qo3LntyO7I3sjv1ty27b3Nyd2yma6b3cm76bv7yvva/Pntyuz668nL2eu/287bvNu63Mr82u3a7N3MydzJ7d3MzN3M3M/K68vJ7cnKqNyp7Pn9yf75/tj+2e3Pzc7Mrdy8zKu8msuq2q3bye3Z/9ncyN3Z28+62svJ7MjJp8q3zPju6O7o7tXMxuzfy96528vL7cr+2v7a/s3b2srKztjd2N3Yzc7Lqdq5/Mns1/3X7vbt1+zo3Njr2Ou/6s7bp9y4yqjap8q3qr2pyNi4ybi6yMmouK7ezcq82rvLu9vK3PrMutz77NrO+9/v3t7OvMva6+vs+v3p/f3MurzZze3s3Ozc7d6+y7zazenMyL3WvfnO6c75zdjP6s7fzc7LvLy8vbuvyr26vK2vuqzazumu2c3pzP/O2q3Zv+i7qMzF3fbe193n3cXe5t3ezMytqsy63Mmrqaqou7uuqKvIi8bLpry2m6ual5qmuaa6prmmmsWJppm2eJSYhJd6hniVc3ZjdlJIUnRAUkUwIDEQEBAAAAAAAAAAA=",
  "AAAAAAAwACkABgAIB0oCBgCEAGIAQABLAAoFCQNFAAIAcAAzAAQIegYoA4UBdAExAFgFRwhpCkQHEgSAAGAAUAdoByYHIARxA1EGWAhrBkgKRQZUA3IBYAAwCXIJcQgwCEAIMAgQCUAIAApVCncLVgtTPJh4yIrbScxL3Sm6B7h8i12bfax9vG7MW2SMiH2HjKmNrI67inaMiIyVXIVseFyXS4Y7iL6HXYermGysfKt9q46XzYedqIyse3dMiDuIi4Z6eJmafKuLqnyKnLm6pWyYfJptmWuXbaiZyYnMeM5rzUrcKbqcrG2djb2MvHupWbxpvI2ojKmcrJ7Mnamdu8yofKh8mXy4i4dcmdyq3IesmXypfKpLl1t47KW9lryIrIfLmYyZ3KeqdnyZbbptqo2aW5o6hjljGDAJQAe1BpXsu3m8aq58z4y/jLrsu6qaq716vkypXps7iuzdvKyMnGycq7zcuty5iZiaiV2KTHdZyJqZ6pi8i5ptbJ3snOrc/MycrIqsjcpsfHy+zczcqHyIW3pLi/2cvZ3dy627Xpr8mNzK7br+upube62MvYuuzrqs3cvaq96K3m2YfKpdy/vMys2b3X6+bc3tqu3cvM2czjvfTN1uy1vbzdyczWyuXa68vLys787NzqzPfb6du56+rs7e267cvcy97O3d3d3+vX++r+//7a/8zu7s7av8vv2N/ov+6+283d3Mzs2+zp7tj+1+y+/tva2Ovo/uft7P643t3tqP247tXb2NzJ/c/szdq77Mnc1/zc7M383d2s28nc2dvf283d39qpzLf7t+7q7/z+/t/o7/vv7+/7/P3+7P37rvuu6K733/6/+a7+rdy868363/fe593+3/y+3J7r3vrP/t36zu/N3b3rvO++3K7a3t3O+b3G3NjP677c7vzO7t3a7trd2N3d7O7rzb3KvsbO2d7Z3Ozt3d3L3rXMpLzInNic2aqymYBacDYgJQADcAmsi8U2gDYwG6AHcKNBdSqKc3hgRkArMBQQejZ5eXljh0BUQDcwBgAICml8SVaWRFQwdCBSAIpwTL27xqpwl1CFIIoQdwBTAGIAUA1oCUcDlhKUAoUAZACGAHUAWABHACUAJgAjABcAFAABC2prZoYDYQAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",
  "AAAAAAAAAAAAAAAAJ4kHVgtSCEAGoQSTJIFJpgljR7YEgURNAygCdQFDKoMIUQphCjAJEAkwCCAHcARAAzABAAukCYInsyaiCKAJgQliKnQIMggwBzAmxQSQA2ADgABjAHABcFrmCKIbcQlACyAIMAe0BIAJIAgABgADAAEAAAABAKnUiJNrhlt3PpcelxnFiNaK1G6ZXYRatimSPXYcZJvXqba6hqqFm4d7iGtnW6c6hjl1OEPNmKyFm8max82JvIa8ha6GnXadhouFjnaMZYlTeVN6VGt0W2Sudsx162O7dcyWrJXMhst1vIabdHtTbFJbQjlETIic2Jm3u6esiJ2oaqhZ55vJusestou4bahNmWz6PKjbmbqmzOett4zXfdlbqLzYure8p7unrIiddo6aXZjauJuojKd9qFyHfdleqW2qDYcedi+GKscKqAiXqeep1dqjuYach4qHe7hqlmyHW3VKVCmlR+hW+Gfo2fi5s8uUu4Os6JymnreNt8vYy8jciKzJq5aZ6Jmn6+jLg8yFq4We153IjajM+8vZveist5zni7Z71nqm+8nbxsznzpnNms2o3aeu/J7KramsqP787dnduM3ZzOrduNynrNqtuayomqj/y86qv6m/qc7p7endyu3P6628vMqdzs3Nzb3Lysvrysvrrtrc3M6svd29q+3qyrnLzPzc/Nzb7d3c3dzMzL27rrr+yr7Kndqq6+35zNrerd6s7qze3N6sv7u+m63Mnbueyo7Lnbyv3O2p7LvNu9zL3cz+zM+rz8vOu667nrz9qe6a37vt7Ny5zc3M673czt3dzsvN67rb28vdvdyu7M3v7dz9z+qs3a7dvt3PzL7erd3c7Mrd3O3s7/3v2+7M3bz82su629zM7fvs3eztur37vuq+zL+9/bvb27zLrOzq6tzK3M2dzKzLvdys7H/Mncz+zO67/eze7P387uy9yZvZi8iM/17ebd2My57OWZxLvFy+PctLzj2u7t/Lm62cnqyc3WzMa83du7usu868vavsm6ma3Xqs+83qir6tjq2c+53qvure+33qncmO2W/fTc5vzb2vzd3My+68ncye3I7Mnrrvu7/J/8vP6f/6v/r83dzd3c7Mrpufrr+uv/7f3J7t78q+y86sr57Nnc2cnv7f/Z27jrufv7+un+6+vr3s3ty/zLu9/r3qv82smv/N/Lu+3cyp7+m++Mv3vPms15rnm9iezpqu24273976vOiK95r4q/iK6Wjq7Pm896vmeedr+InoSfc56Dn3CucL5gfmBecF9wW2CaYIgyaiBHMTgxOCAIFakgphK2IKYCpgCTAFAAQACHAHQAoQCiAKMAegGXA4nAV4AyUCAAIQAAAAAHYAeBBss0qDWMYVgjTTA5EqsQdwCVAHNAc2BwEEAEpYCEALQAkgDEMKQAeAFrIUmgNVATgAVwB0AEEAgABAmUCIMMkwmCCLQHgQWYJIUEgwKkA4MDYQJAASABIAAAAAAMdgzWLLQbowmDCHAHYAdQB1AEQAIQAzADIAIgAhACAAEAAQAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",
  "AAAAAAAAAAAAAAAAAEAAshqiC3AKUAiwBZAFkQOAAXAZwAqgCGALQAgxBiEEIAJwDIILcQphCUAMQBjQBqAGkhvhC5AMcAxiC1gLNQlVB7Q8sytxGkEIoDaVFbIDgAOQOsQ7gDpAKJBItQdhBDAEMB3DDJMMcQxACcQYwgagBJE81AyhC4AKcBtkCYIJkQdwHXALIAkQBxAGRAtUCkMLYN5hjFB8UHxjjHZ+VGxTXlTNY7phmUF8ZHt3bKZslEp0q2WcYptTjXVux1ylWlRZVP2ly4Opc5xTfYZ9hn1lfXP9dN1QrEKMhH2GbGVpVGh1/nOdc5xhfHRtdl5TWzI5Qu+EzUKsIZxkfZd+hmx2rFW9ZJxQi1CbQaplirl8zGu837y9u3u6bap9y12sW6terf3N2726q528rq2Ny3u3erjt3Ny8q7uNy468jbxrnOqo7szNvIubfKxtqV2YPMuNrO/czsmNup25fbueu5yrm7z+zN2tuq2drn3Nrbx7rHmb/qu9i3x6rIy+jJ2cm5yNi66brYqMh1x33bjMubuIW6nqq8y7q8ubu77bjaucm6ur78usur2qnMt+um67bap+nO/d7dzMrI2bn9uuy02ti87uvb68navsq/+rzqusufy67tveus3Krrqd643cbbqdre7NvL2cvZ2rf8tuq32qvbz/3e3NzL6tvp3eft6dvZy97N7cvpy9vb1OrW2+3rzfrfy8yXepNYlBXHTeqY3b7P/87d7Nrd6vzq/er/6d7d3d/N3avrzOrt6f7r/unsyf7P/t7q2ezp/enu6e/a/87u3t7N7sruyt7u/rz9ut3I7v+/7d3bv+q/+t/oz+rfzL/fvt7r6tz6/un96uvm7fzt/93c7Nzd/O38/f7t7e3d7d/e2+3M3tzt6e/b7dz/y+7f7s7tvP3K/dn92O7ozO7t39/M3szd3N7q7+nMyu7b3d/c/v3pzvnv/t/s3svfze/e7tzd6s/p3//c693q7Nrs/u3cyurL+937/fr+6e/t3O/t79vs3Ovt+e3o/9f/3c3d7s3auty6y9rbydy6y7m/uczXysec1b3VrNWd1J3CnbOdsKpQhyC2MMVAhCBVIDshyTDGMLZApCCLIWxASUBZUJxAqEC3QLVQpFCzUKVAe1G7cLhApjB7Q1lha5A5kDqCnKC4oKZwmyN6cGcgRAAyCdupuJi2V6Q3kjbWNaNFwljEVtU0sgKQAlABQAEwADAAIANACLR3kFdwFmBFYCRAAzADEAIQAhABAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "AAAAAAAABJMAcQCxK+kKxAyUCpQJdAZEF7YGdQWmLOcLtQuECLUHdQZFNtcDtgKEO/gIxgqVC2UHZAVlN+oGxwWFLecMpQuFC4YIdQdFCWUIRQdnX5oNdwyGDYcMdwyJK8oKqAmHf6h9l3ynbLuMuIqnbohslzp3vbiZpotmbJhcl22HbppNiEm5broNmAx2DGYJZgln6oebVmzWzae81Y3Wjdp9yW3IXrtNx0vWzciuuH67X8xeuVzabbs9xT7Y7siOpo6pfstul16nXMpMxEzG/KedtpzJTdpMt1y2TatLxky17qauya6cfs193W7Mbcta3E6q7bet1Y7IfMt7zHuubMxLzGvL3bndxq21nLmM1m26Xdtb2U3G/Lis1ozn7cuduJzI/bucllvoveut2o7Kftt9y33KXctb2UvqzOycvX3NXt1+zH29XcxN2U7a7cuNvI2+jc5tzV3cbMxd2m3b7Omc2ZrpbttsyWvaXctayF3Z7tuuzL+9fr2NvG3Mbdxa6j3c7dut6Y3abeuM63u9bc1bzHzJ3bnd2KvJntyOzYzK/dmM6I25zdmuyI66ndt9yX3Zvcyr23za/t7cjIysbL5drE3IXd1Mu+yL7c3LnHyZftuNuJ2cjd1su82qzc3bmbuancuNiJ6Ibttdt9zHzMvJma2pfOtst2y4ndycyN3J7d3be4usfq59nG25Xc1MrN2b7szbi5ucf9t9uX2oTe5ru8yrzNvbqrqanruNmHyZTtxMu9ut/sy9m36b7tysyo3L3tyNzN3KzO/Nv6+tnd+Ozp6/fc9d3d3d3e6864vafuyN6376Xu49y97L7e3c/Kv6rey9yp7ajdxs29zq/uy9zL68n9yPy37Lf8x9rN7M7u/dvq6uns6eznu9Xu9t7d3O/u/NzK6sju6M3Wzdft5d3Mzs3N7c3by6n92Pzo7fX+1N3t7d/d6u3q7O/t6e7r39/u2/zL//7+667nvu7P6tza7u/96vzb7e7ezu+p38/svL6m3r/dysym3tz97v3Z3t3u2v7a7t396t7p7e3ezO7L7t3d2u7M/c7+2+7N7f7+/M3q3u7P+uzb6+7e6tvr2+7e/svq/e/e+7zY3t/P6r7Jvt3f7tza3N3+6+3q7dzu7N7q7e/f3N7t7P3t7e3t7t797Pze7M/sy83MzMzr29rM3M777v3M/e7+7O3K7tzf2s7t7t/ru3iKbM7f26zartre6s7s39jO2N3c7d7t3dy67sn+28/s3uzu2u3c/d/e3O3Lv9jv6c7c39nu6N7d3d/u3t7Z/9j+6d7N3ev9+97t3e/L7bncvdre6d3N7Mnt2P7N/e/szd3a3Pfu+P7r7u7e3e/M7d7e3L3K3tnv+r78z/je+sz9ze7c2dzb2+vu6t3s7uzf6+7d3t/e3M66vtnu6O7s79f/6d/Jzc/e7evM7Nn++u3dzNz++939z++8+73azur++u7t3Nrf6+zM+s7c/bzL3unf+u3M7uvv+93d3dzP3L3avdj8yO3X3Mjfys3Z3cneyb3Gu7O+yazJm+Wd9KrIqcWIoFRwIkAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",
  "AAAAAAAAAADJVatkq3a5eJ2anamcqWyovJi7Z4l3qmerqXlXemZaN7pme1WqZrp2nJptqY2pnHe8Zpt2imWKda2GvaqsyYzbzOvZ6Kq4m7ic2Zu4q+u66ur83svdyL67vsqdyYy7jdju2b2qrcrOus3Ljrttuo7ZzsreqL3InsicynzIu6i9yO7c3rnduc67rcqcypzbrOy/zP3K3cm9uq7NjcvN2f253tyt6b3Xr9mdq53ajdudua7szduN2d3J/dvt277KnsndyrrZy5q9ur3srNvs3Mr83O3d/L3cvtu+3Iy6jryuzN3c3euszM3Mzcyeu97N3dzN3du8vKutvN3c+8nMmrzL66vYyb2qu6vOvKy7zdyt283L3arOut2q3cu9qcys3Mrt2q3arcityJ66nbmdum6pn5p+qKpmqVWbRHtkmZOppajWtoPLiXtneZp6iIu6Sdl3qniZq4q8qpy7eoqLvHmqq8s7uEyqDJotqwyrPcwaqYnZeqisipuZisp7yKy6ecqbzKqpi5qrmrzLe5p761nreNuZuMuqi4qLu3q6m6qsicvKy3nMmbyYfJmNqp2anajNiduIzZmdqcyrv7vO/P3t7N3K+8z8m+zN3b3crO2r7uv97czPzd7N3t7O3Z3Nnbvu7c6sv87ezt6+nb6Nza3b3tzvy7/bz/y+3IzLvbzf2+7f7rzdrc7Ovt2u3a3Nvt3e3vzczs7Orrzezs7uzf7c783Nu73brdx9vr7vn++u7t7uzf6e//3v/u/e3p/ur93v7rvc3P3N/r3/rf/t/t3+7f7t7t7uz+/O/p78nu6u79//7e28773fvv+t/u3v7e/e/+3vzN+c793f/Ozc7szu3P77zM3eve3d7svuzu693t7u3rzezd29zt3Nza29jMvMzKzancqcupy6rrq+u73Lnbudqo6qi5mayYm5ireK2Km3iYaXi3ZIdjZmE2YAZQBUAFMAQwAjAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",
  "AABssIxwanBpUFQARABTAFIAQAAgABAAAAABABEAAAAAAAEAnnCLQGogSAA2AAQAAgACABMAAgAAAAEAAQABAAAAAQCdUHswWkA2UCpwCWAYUBUgBQAEAAQAAwADAAMABAABAI5AexBZEFcARwA3AAUAFAAVAAMAEwADAAIAAwACAANDC9IIgAIgAAAAAAAAA1MCsQzBCnAGQAAgAAAAAAOhAIAIwgaABWADUAAwABABsABgDtQKoAdgA1ACwQKwAXAV03rRSJA8UDpAHVAKIAehFbEeswxBDWAKYA7QCpAIYAhQidF4oFyAakBakEpQLUA2MD1xOkA+YCpAJ8EloCWiA1Ad0AmQC5AIQAtACTAMWAopDJoKZw1HCjMNNQcjCmIGMKtiZ0A8YzpAO1EoMQ56ClcNugt5DFYKVA1DCjIHowRwjcFbgD1AOiAdMAoQC2oKeH3EWqFNgDdBLWAZMBhRBlAM2QqZDWYKQw1ECEQNMwoTCUIIEAahBWAEggIgA4AEsO3byouai0pJO3d8ZH1cTErtnJtMTVmpOHxVi1WYZFpz7LrYe6xZXDichmpWrWyLSd6q23p8aLtIrKZadUqlt2Tsi9p73GrZSt1ny2e6eJhabJyafKlrmFppq2hLfWuKSP/JrJiOWltWjKZ6Ra5ke1R/Yk0wfCBoIngxaFRZeFm72uyZ3LztvN28/Yjd692c7e3s3u2+3e69vu2N7W3Nntn/7c/Mr9yuza7er82ezH/r383PzO/cvtyezI3Z3tt//u/O3sz+zaysru2u3b/dq+393r7Lr8u93K/vnt7+7L79792f2q/rn+ye7Z3/nv2P/t79rf7O/v///+6//p/en97s7azqvey83b79je3u/azs3P297Lzv7v++7H3rXt6s3/z/yu7Lz97Pv/9t7/3fi+/9/+z/re+dz/zvu+6N73zf3O6bzG7drd2u/rzvvu/N/f3eu9yt343fje6L3Pzdjt2s/avtjO2b3HrbesxezFrLXstbyk66SplI2EjHNcZEdVxiOEA6gCkwCkAJIA1QCjAMQAowCAAFAAPAAqACEABAmaB5MFxQajBZkEpgPVA6QDxwOlA9cBpABxAHIAUABxCnAMcQyADZAMYApQBzAGMAYwBSADIAMwAyAEEAIAAyAAIAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=",
  "AAAAAAAAAAAAAAAAAAAAAAAAAgADAAMAAwADAAQABQADAAUABgIGAQYBBgEXAgcRBhMVMxgjByQHVAY0BFQGNQdFCSYJRRglOUVKRUpEWlRLRit2W2UbdT1mKnYsZUxlTGVMZDtlO1VMZjxVK1UbRgl1OkVcZTxVCWUsdIlUeTRqRFo0SUNXQ1gzWDNYE1YDWBNWA0QDMgMzA4nKyXibh7p3ycjJqLjMyFi86qt4vHi7Zrzfupuod7davP3Kiaubqpm8nLyMquyoeareqZqriKl4qMi4qKdmp2as7bqou4i5eLyOunqo3piaq83Jmr2bvHi62qi4l+u53azru7m8msqHrJyre6nZqdmui7x4vIuqV6x560f6jpc37Ku6mLuZyni828nq3Oy6/Kz/qv++75rtm92a7pvems/c/Mzs/P3M/87Mz8y+zO29vc2tuq2rrbuue62JrJmdmf6b/KzMifyazpvMmr6arou/zc6srbuuu77Oz82fvK+uz77ems+bzau/nN6svpy+r8++r5//nq6frJ6vi66KjXq9mruaq3rrmv3Nyt397cz8zv68/7z/vf+8/63/q92r387v3O3M/cvu7f3d3c/Mv87e3q/Nrb2/ra68/q2tnKyrvavNq82qvKrMq82c3qz+nb7O/b6/zL7Ov86vvb+dvr/fz8+LzqzOrb/Ovs++z+/P7q7Prc6by5vNnL7Mvcy+vf69rbytqq2LmmqbWHlpeThsSUmpGokKeAp4CKcGqTW7BGdJ2gp4C3cKdiveCrwIlwVKOv0KeQubCpocnAyLSewIeCneCJwbiAl4JtgEuQNlBXZc7gp3K4gKV1yOCmporgaKSt4Imy2bDHk52ge2Vvw13Uv8Cskcigp5HJwLiyjZJ9pNqwx3C2cJVgpGrGe5h4lkSVRKRFtkC2Y6ZR12XIYtl212XZdtd2t3WmY7ZiuGOlc6VytGKnc6Z0tma2VKZktXSmU3ZglWCGc5VUlGKmgaVypWG0Y6ZStmTHVKZlx2W2ZLhitlPWUsdTxVO3U6RDxUK0QpRCd1KFQqZAs0CmQoE1oTKRIYEkcSNgIXMSUBEwAFAAQABAABAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAA=",
  "AAAAAAAAAZAG0gZ5B64GnQW8BIwFqgipDacJhgfGB5YGdgh2BZYFlwWmBYsIvwicB80HjQVsB30MnAuZCNoHtwh8B4cJVwiXCrUKlwrdCb0JnAiKCIcJqBukKZosjjqIWKpWeFenWKZKxQmmSX15nFnaWKlnpkuWHbULkwvUCoQKYwhUBUNLtovpjMee6YvGJusZyTb5itab6FzGLtd81VvmarRtlT3GqfqJ527Xi8W92ZrHa/aM1ZrYqsZ8tjuUfYV7dJxk3LbM6bzHreh9x33aS8m8+szXz5qNpk3ZfKiOl4uFnXWdds+bzZnc2IvHjPrc2M38i+nf+Z3XncVcs32US3SMpavHrvps523nWtZ52YfZafqK6Lz4fbhvuIzYW/h8yI6YXbi6+nrnnOis15zpusm7+cvZi+q52Jy3TKeeqJ2IvZituN37bdlu6IvYnuqbys77zenPqn64ntqMuY+6jKmfqL2Z35rdmLzYi8mc++zp6vrb6d75refd13y4rZi8iJ24nJrOyczLz6/cz7zfi866/LnN/cnNqd2qrLud3J3Mr8ususyou5nPr72tnr2cvsr/m979v6uevqvNu++7zau/m5yr3bm9q86v3p/vzM6sfZvfzP24+rn+rv2cr61+nK27zbr95+vK7I7sr+7e7M7su9y778rOqM7J7brfu73Krsq9uu/Z3bvOrr2tzd3Kzazcu+z+2r6Zraq8u73tvdvey727zqnKm7+vvq67vcuvja+sru2fvH2ujKzLzrvMq+yrrqvtu9ys/a/Lr+++vc6drZ7O/snsq82t7Jz/rt3dvtvLu/3q/br9vMyezt7tu9u628v/qN6pzpqtq7yqy4q7qpy6erhKyTfOOZ5InjaNRtknqBt1GWMGoQSAA1AAYACQBHALYAmHBd4AvAFsAWoAbARLC10IWga4BZUDogBQAHADUAqQCWMHyQSLBrsFegCMA4oMpQlXCkkJZQanA3UChANyCZAIdghtB2wIrgZLCLkIiASDBHIKQAggCCAIAAYAAgAAAAJQBpACcAIwAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
].map(encoded => atob(encoded));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = !("IntersectionObserver" in window);
  let motion = false;
  const animations = new Map();
  function syncMotion() {
    const mode = document.documentElement.dataset.motion;
    motion = visible && !document.hidden && (mode === "on" || (mode !== "off" && !reduced.matches));
    root.classList.toggle("ost-motion", motion);
    if (!motion) {
      animations.forEach(animation => animation.cancel());
      animations.clear();
    } else updateMeter(audio.currentTime);
  }
  function updateMeter(position) {
    if (!motion || audio.paused || Math.floor(current / 5) !== face) return;
    const bins = meters[current];
    const offset = Math.min(bins.length-2, Math.floor(position * 4) * 2);
    list.querySelectorAll('[aria-current="true"] i').forEach((bar,k) => {
      const pair = bins.charCodeAt(offset + (k >> 1));
      const level = (k % 2 ? pair & 15 : pair >> 4) / 15;
      bar.style.transform = "scaleY(" + (.14 + .86 * level * (audio.muted ? 0 : audio.volume)) + ")";
    });
  }
  function animate(node, frames, duration) {
    if (!motion || !node.animate) return;
    animations.get(node)?.cancel();
    const animation = node.animate(frames,{duration,easing:"cubic-bezier(.22,.72,.22,1)"});
    animations.set(node,animation);
    animation.onfinish = () => { if (animations.get(node) === animation) animations.delete(node) };
  }
  if (!visible) new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe(root);
  document.addEventListener("visibilitychange",syncMotion);
  document.addEventListener("nw-motion",syncMotion);
  reduced.addEventListener?.("change",syncMotion);
  audio.addEventListener("volumechange", () => updateMeter(audio.currentTime));
  syncMotion();

  function setTime(position = audio.currentTime) {
    const duration = !loading && Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration : tracks[current].length;
    const fraction = Math.min(1, Math.max(0, position / duration));
    seek.max = duration;
    seek.value = position;
    seek.style.setProperty("--ost-progress", (fraction * 100) + "%");
    seek.setAttribute("aria-valuetext", time(position) + " / " + time(Math.round(duration)));
    updateMeter(position);
    find("needle").style.setProperty("--ost-angle", (18 + 23 * fraction) + "deg");
    elapsed.textContent = time(position);
    total.textContent = time(Math.round(duration));
  }
  function setPlaying() {
    const playing = !audio.paused && !audio.ended;
    const verb = playing ? "暂停" : "播放";
    toggle.setAttribute("aria-label", verb);
    stage.setAttribute("aria-label", verb + "唱片");
    root.classList.toggle("is-playing", playing);
    const active = list.querySelector('[aria-current="true"]');
    if (active) active.setAttribute("aria-label", verb + " " + tracks[current].cn);
  }
  function showFace(index) {
    const direction = index - face;
    face = index;
    sides.forEach((button,i) => button.setAttribute("aria-pressed", String(face === i)));
    list.innerHTML = tracks.slice(5 * face, 5 * face + 5).map(t => `
      <li>
        <button type="button" class="nw-ost-track" data-track="${t.index}"
          aria-current="${current === t.index}" aria-label="播放 ${t.cn}">
          <span class="nw-ost-n">${t.number}<i></i><i></i><i></i><i></i></span>
          <span class="nw-ost-track-name">${t.cn}<small lang="en">${t.en}</small></span>
          <time>${time(t.length)}</time>
        </button>
      </li>`).join("");
    setPlaying();
    if (direction) animate(list, [
      {opacity:.2,transform:"perspective(800px) translateX(" + direction*14 + "px) rotateY(" + direction*9 + "deg)"},
      {opacity:1,transform:"perspective(800px) translateX(0) rotateY(0deg)"}
    ],390);
  }
  function displayTrack() {
    const track = tracks[current];
    status.textContent = track.number + "　" + track.cn;
    label.src = track.cover;
    setTime(requestedTime ?? audio.currentTime);
  }
  // Keep user intent separate from temporary pauses for full-length films.
  const preference = "nw1225.music";
  const slider = find("volume"), percent = find("percent"), mute = find("mute");
  const prompt = document.getElementById("sound-start");
  let wanted = true, film = false, restore = false, generation = 0;
  let level = 12, pending = false, blocked = false;
  try {
    wanted = localStorage.getItem(preference) !== "off";
    const saved = Number(localStorage.getItem("nw1225.level"));
    if (saved >= 1 && saved <= 100) level = Math.round(saved);
  } catch {}
  function remember(value) {
    wanted = value;
    try {
      localStorage.setItem(preference, value ? "on" : "off");
      localStorage.setItem("nw1225.level", String(level));
    } catch {}
  }
  let context, gain;
  function output(value) {
    if (gain) gain.gain.value = value;
    else { try { audio.volume = value; } catch {} }
  }
  function prepare() {
    output(level/100);
    if (!gain && Math.abs(audio.volume-level/100) > .001) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || location.protocol === "file:") return false;
      context = new AC();
      const volume = context.createGain();
      volume.gain.value = level/100;
      volume.connect(context.destination);
      context.createMediaElementSource(audio).connect(volume);
      gain = volume;
    }
    if (context && context.state !== "running") context.resume().catch(()=>{});
    return true;
  }
  function renderVolume() {
    const v = wanted ? level : 0;
    slider.value = v;
    slider.style.setProperty("--ost-progress", v+"%");
    slider.setAttribute("aria-valuetext",v+"%");
    percent.textContent = v+"%";
    mute.title = wanted ? "静音" : "取消静音";
    mute.setAttribute("aria-label",mute.title);
    mute.setAttribute("aria-pressed", String(!wanted));
    prompt.hidden = !blocked || !wanted || film;
  }
  function halt() {
    generation++;
    pending = false;
    audio.pause();
    if (!wanted) output(0);
    renderVolume();
  }
  async function play(auto=false) {
    if (film || !wanted) return;
    const id = ++generation;
    pending = true;
    blocked = false;
    renderVolume();
    try {
      if (audio.error) audio.load();
      displayTrack();
      if (!prepare()) {
        if (auto) throw new Error("Manual playback required");
        status.textContent = "请使用设备音量键调节";
      }
      audio.muted = false;
      await audio.play();
      if (id !== generation) return;
      pending = false;
    } catch (err) {
      if (id !== generation) return;
      pending = false;
      blocked = true;
      if (!auto) status.textContent = "未能播放，点击重试";
      setPlaying();
      renderVolume();
    }
  }
  function togglePlayback() {
    if (film) return;
    if (!audio.paused && !audio.ended) {
      remember(false);
      blocked = false;
      halt();
    } else {
      remember(true);
      return play();
    }
  }
  function changeVolume(value) {
    if (film) return;
    if (!value) {
      blocked = false;
      remember(false);
      halt();
      return;
    }
    level = value;
    remember(true);
    renderVolume();
    if (audio.paused || pending) play();
    else output(level/100);
  }
  slider.addEventListener("input",()=>changeVolume(Number(slider.value)));
  mute.addEventListener("click",()=>changeVolume(wanted ? 0 : level));
  prompt.onclick = ()=>{remember(true);play()};
  renderVolume();
  window.ostFilm = open => {
    if (film === open) return;
    film = open;
    if (open) {
      restore = wanted && !audio.paused && !audio.ended;
      halt();
    } else {
      const resume = restore;
      restore = false;
      renderVolume();
      if (resume && wanted) play(true);
    }
  };
  audio.addEventListener("play",()=>{if (film || !wanted) halt()});
  function autoStart() {
    if (wanted && !document.hidden && !film && audio.paused) play(true);
  }
  function unlock(e) {
    if (!blocked || !wanted || film || !audio.paused || document.hidden ||
        e.target.closest("#sound,#sound-start,.nw-ost-phonograph,.nw-ost-controls,.nw-ost-stage,[data-track],dialog,[data-film]")) return;
    play();
  }
  document.addEventListener("click",unlock,true);
  document.addEventListener("keydown",e=>{
    if (["Enter"," "].includes(e.key) && !e.repeat) unlock(e);
  },true);
  if (document.hidden) {
    const firstVisit = () => {
      if (document.hidden) return;
      document.removeEventListener("visibilitychange",firstVisit);
      autoStart();
    };
    document.addEventListener("visibilitychange",firstVisit);
  } else queueMicrotask(autoStart);

  function choose(index, manual = true) {
    if (film || (!manual && !wanted)) return;
    if (manual) remember(true);
    current = (index + tracks.length) % tracks.length;
    requestedTime = null;
    loading = true;
    audio.src = tracks[current].url;
    showFace(Math.floor(current / 5));
    animate(label, [{opacity:.1,transform:"scale(.91)"},{opacity:1,transform:"scale(1)"}],460);
    animate(status, [{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],320);
    return play();
  }

  sides.forEach((button, index) => button.addEventListener("click", () => showFace(index)));
  list.addEventListener("click", event => {
    const next = event.target.closest("[data-track]");
    if (!next) return;
    const index = Number(next.dataset.track);
    if (index === current) return togglePlayback();
    const restoreFocus = document.activeElement === next;
    choose(index);
    if (restoreFocus) list.querySelector('[aria-current="true"]').focus({preventScroll:true});
  });
  stage.addEventListener("click", togglePlayback);
  toggle.addEventListener("click", togglePlayback);
  find("prev").addEventListener("click", () => choose(current - 1));
  find("next").addEventListener("click", () => choose(current + 1));
  repeat.addEventListener("click", () => {
    audio.loop = !audio.loop;
    repeat.setAttribute("aria-pressed", String(audio.loop));
  });
  seek.addEventListener("input", () => {
    const seconds = Number(seek.value);
    if (loading || audio.readyState < 1) requestedTime = seconds;
    else audio.currentTime = seconds;
    setTime(seconds);
  });
  audio.addEventListener("loadedmetadata", () => {
    loading = false;
    if (requestedTime !== null) {
      audio.currentTime = requestedTime;
      requestedTime = null;
    }
    setTime();
  });
  audio.addEventListener("timeupdate", () => {
    if (!loading && requestedTime === null) setTime();
  });
  audio.addEventListener("ended", () => choose(current + 1, false));
  audio.addEventListener("play", setPlaying);
  audio.addEventListener("pause", setPlaying);
  audio.addEventListener("error", () => {
    status.textContent = "暂时无法播放，请重试";
    setPlaying();
  });
  window.toggleOST = togglePlayback;
  showFace(face);
  displayTrack();
})();
