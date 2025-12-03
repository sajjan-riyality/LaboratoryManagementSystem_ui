<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c"%>
<jsp:include page="../modules/header.jsp" />
<c:if test="${sessionScope.role == 'ROLE_ADMIN'}">
<div class="row">
    <div class="col-lg-12 p-5">

        <!-- Alert container -->
        <div class="position-fixed top-0 my-5 end-0 p-3" style="z-index: 1100;">
            <c:if test="${not empty successMessage}">
                <div class="alert alert-success alert-dismissible fade show shadow" role="alert">
                    ${successMessage}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            </c:if>

            <c:if test="${not empty errorMessage}">
                <div class="alert alert-danger alert-dismissible fade show shadow" role="alert">
                    ${errorMessage}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            </c:if>
        </div>

        <div class="card">
            <div class="card-header border-bottom border-dashed d-flex align-items-center">
                <h4 class="header-title">Patient Registration</h4>
            </div>

            <div class="card-body">
                <p class="text-muted">Please fill in the patient details.</p>

                <form class="needs-validation" action="savePatient" method="post" novalidate>

                    <!-- Name -->
                    <div class="mb-3">
                        <label class="form-label" for="name">Full Name</label>
                        <input type="text" class="form-control" name="name" id="name"
                               placeholder="Enter patient name" required
                               pattern="^[A-Za-z\s]{3,60}$" minlength="3" maxlength="60"
                               title="Name should contain only letters and spaces (min 3 chars)">
                        <div class="invalid-feedback">Please enter a valid name.</div>
                    </div>

                    <!-- Gender -->
                    <div class="mb-3">
                        <label class="form-label d-block">Gender</label>
                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" name="gender" value="Male" required>
                            <label class="form-check-label">Male</label>
                        </div>
                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" name="gender" value="Female">
                            <label class="form-check-label">Female</label>
                        </div>
                        <div class="invalid-feedback">Please select a gender.</div>
                    </div>

                    <!-- Age -->
                    <div class="mb-3">
                        <label class="form-label" for="age">Age</label>
                        <input type="number" class="form-control" name="age" id="age"
                               placeholder="Enter age" required
                               min="1" max="120"
                               title="Age must be between 1 and 120">
                        <div class="invalid-feedback">Please enter a valid age.</div>
                    </div>

                    <!-- Mobile -->
                    <div class="mb-3">
                        <label class="form-label" for="mobile">Mobile Number</label>
                        <input type="tel" class="form-control" name="mobile" id="mobile"
                               placeholder="10-digit mobile number" required
                               pattern="^[6-9]\d{9}$" minlength="10" maxlength="10"
                               title="Enter a valid 10-digit mobile number">
                        <div class="invalid-feedback">Please enter a valid mobile number.</div>
                    </div>

                    <!-- Address -->
                    <div class="mb-3">
                        <label class="form-label" for="address">Address</label>
                        <textarea class="form-control" name="address" id="address" rows="3"
                                  placeholder="Enter full address" required minlength="5" maxlength="200"></textarea>
                        <div class="invalid-feedback">Please enter a valid address.</div>
                    </div>

                    <button class="btn btn-primary" type="submit">Register</button>
                </form>
            </div>
        </div>
    </div>
</div>

<!-- Auto close alerts -->
<script>
    setTimeout(() => {
        document.querySelectorAll('.alert').forEach(alert => {
            if (bootstrap.Alert.getOrCreateInstance(alert)) {
                bootstrap.Alert.getInstance(alert).close();
            }
        });
    }, 4000);
</script>

<!-- Validation Script -->
<script>
(function () {
    'use strict';

    const forms = document.querySelectorAll('.needs-validation');
    if (!forms.length) return;

    const genderInputs = document.getElementsByName('gender');

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', function (event) {

            // Gender validation
            if (!Array.from(genderInputs).some(i => i.checked)) {
                genderInputs.forEach(i => i.setCustomValidity('Please select gender.'));
            } else {
                genderInputs.forEach(i => i.setCustomValidity(''));
            }

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
})();
</script>

<jsp:include page="../modules/footer.jsp"></jsp:include>
</c:if>