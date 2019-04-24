/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';

    var app=angular.module('dashboard');

    app.directive('detailsControl', function () {
        return{
            restrict:'C',
            link:  function (scope, element) {
                element.on("click",  function () {
                    var tr=$(this).closest('tr');
                    var tdi = $(this).find("i.fa");
                    var extraAnnot=tr.siblings();

                    if(extraAnnot.is(':visible')){
                        extraAnnot.hide();
                        tr.removeClass('shown');
                        tdi.first().removeClass('fa-minus-square');
                        tdi.first().addClass('fa-plus-square');
                    }else{
                        extraAnnot.show();
                        tr.addClass('shown');
                        tdi.first().removeClass('fa-plus-square');
                        tdi.first().addClass('fa-minus-square');
                    }
                });
            }
        }
    });
    app.directive('addRow', function () {
        return{
            restrict:'A',
            scope:{
                data:"="
            },
            link:  function (scope, element) {
                element.on("click",  function () {
                    var empty = false;
                    var input = $(this).parents("tr").find('input[type="text"]');


                    //console.log($(this).parents("tr").children().first().css( "border-color" ,"red"));
                    input.each(function(){
                        if(!$(this).val()){
                            $(this).addClass("errorInput");//css( "border-color" ,"red");
                            empty = true;
                        } else{
                            $(this).removeClass("errorInput");
                        }
                    });
                    $(this).parents("tr").find(".error").first().focus();
                    if(!empty){


                        scope.data.annot[0].charge= input.eq(0).val();

                        input.each(function(){
                            $(this).parent("td").html($(this).val());

                            // console.log(  $(this).val());
                            //if we want to change the original data in scope it has to be here!
                        });
                        $(this).parents("tr").find(".fa-check-circle, .fa-edit").toggle();
                    }
                });
            }
        }
    });

    app.directive('editRow', function () {
        return{
            restrict:'A',
            link:  function (scope, element) {
                element.on("click",  function () {

                    $(this).parent().siblings().slice(3).each(function(){
                        $(this).html('<input type="text" class="form-control form-control-sm" value="' + $(this).text() + '">');
                    });
                    $(this).parents("tr").find(".fa-check-circle, .fa-edit").toggle();
                });
            }
        }
    });

    app.directive('nrproModal', function () {
        return{
            restrict:'EA',
            scope:{
                callback:"&",
                message:"@"
            },
            templateUrl: 'app/dashboard/singleResult/modal-template.html'
        }
    });
    app.directive ("hlFrag", function () {

        return{
            restrict:'EA',
            scope:{
                targets:"="
            },

            link:  function (scope, element) {

                element.on("mouseover",  function () {
                    $("molecule").find(".node").each(function(){
                        var node=$(this);
                        scope.targets.forEach(function(d) {
                            if(node.hasClass(d)){
                                node.find("text").addClass("hlregion");
                                return false;
                            }
                        });
                    });
                }).on("mouseleave",  function () {
                    $("molecule").find(".node text").removeClass("hlregion");
                });
            }
        }
    });

})();