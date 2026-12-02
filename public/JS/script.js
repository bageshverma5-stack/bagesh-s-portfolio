// LeetCode graph: reads Easy / Medium / Hard numbers and draws the ring and bars
(function () {
  var easy   = parseInt(document.getElementById('easy').textContent, 10) || 0;
  var medium = parseInt(document.getElementById('medium').textContent, 10) || 0;
  var hard   = parseInt(document.getElementById('hard').textContent, 10) || 0;
  var total  = easy + medium + hard;

  document.getElementById('total').textContent = total;   // center number
  if (total === 0) return;

  var e = easy / total * 100;            // where green ends
  var m = e + medium / total * 100;      // where orange ends

  document.getElementById('ring').style.background =
    'conic-gradient(#22c55e 0% ' + e + '%, #f59e0b ' + e + '% ' + m + '%, #ef4444 ' + m + '% 100%)';

  setTimeout(function () {               // small delay so the bars animate
    document.getElementById('easyBar').style.width   = (easy / total * 100) + '%';
    document.getElementById('mediumBar').style.width = (medium / total * 100) + '%';
    document.getElementById('hardBar').style.width   = (hard / total * 100) + '%';
  }, 100);
})();

// GitHub ring and bars
(function () {
  var n = function (id) { return parseInt(document.getElementById(id).textContent, 10) || 0; };
  var repos = n('repos'), streak = n('streak'), pinned = n('pinned');
  var total = repos + streak + pinned;
  if (total === 0) return;

  var a = repos / total * 100;
  var b = a + streak / total * 100;

  document.getElementById('ghRing').style.background =
    'conic-gradient(#22c55e 0% ' + a + '%, #f59e0b ' + a + '% ' + b + '%, #ef4444 ' + b + '% 100%)';

  setTimeout(function () {
    document.getElementById('reposBar').style.width  = (repos / total * 100) + '%';
    document.getElementById('streakBar').style.width = (streak / total * 100) + '%';
    document.getElementById('pinnedBar').style.width = (pinned / total * 100) + '%';
  }, 100);
})();