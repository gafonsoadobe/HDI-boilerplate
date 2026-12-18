$(function () {
    $("#quickAccessModal").click(function () {
        $(".quickAccess").show();
    });

    $(".modal-close").click(function () {
        $(".quickAccess").hide();
    });

    $(".link-close-modal").click(function () {
        $(".quickAccess").hide();
    });

    var $instabilidadeOverlay = $("#instabilidadeOverlay");

    $instabilidadeOverlay.addClass("is-visible");

    $(document).on("click", "#instabilidadeFechar", function () {
        $instabilidadeOverlay.removeClass("is-visible");
    });

    $instabilidadeOverlay.on("click", function (event) {
        if (event.target === this) {
            $instabilidadeOverlay.removeClass("is-visible");
        }
    });
});
